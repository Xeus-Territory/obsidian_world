import test, { describe } from "node:test"
import assert from "node:assert"
import { createResolver, pageUrl, stripFrontmatter, toAgentMarkdown } from "./agentMarkdown"

const BASE = "wiki.xeusnguyen.xyz"
const SLUGS = [
  "index",
  "Tech-Second-Brain/Containerization/Awesome-Helm",
  "Tech-Second-Brain/Containerization/Awesome-Kubernetes",
  "Tech-Second-Brain/Operation-System/Linux/Awesome-Linux-Troubleshoot",
  "Tech-Second-Brain/AI--and--ML--and--Data-Engineer/Awesome-AI--and--ML--and--Agentic",
  "Tech-Second-Brain/Cloud/Notes",
  "Tech-Second-Brain/Cloud/AWS/Notes",
  "Tech-Second-Brain/Personal/Kubewekend/Kubewekend-Session-1",
  "Tech-Second-Brain/Weird/Setup-(old)",
]
const SELF = "Tech-Second-Brain/Containerization/Awesome-Kubernetes"
const resolve = createResolver(SLUGS)
const run = (src: string) => toAgentMarkdown(src, { baseUrl: BASE, selfSlug: SELF, resolve })
const url = (slug: string, anchor = "") => pageUrl(BASE, slug, anchor)

describe("stripFrontmatter", () => {
  test("removes a leading frontmatter block only", () => {
    assert.strictEqual(stripFrontmatter("---\ntitle: A\ntags:\n  - x\n---\n\n# Hi\n"), "\n# Hi\n")
    assert.strictEqual(
      stripFrontmatter("# No frontmatter\n---\nnot fm\n---\n"),
      "# No frontmatter\n---\nnot fm\n---\n",
    )
  })
  test("tolerates CRLF and BOM", () => {
    assert.strictEqual(stripFrontmatter("﻿---\r\ntitle: A\r\n---\r\nBody"), "Body")
  })
})

describe("pageUrl", () => {
  test("builds absolute URLs, index is the root", () => {
    assert.strictEqual(pageUrl(BASE, "index"), "https://wiki.xeusnguyen.xyz/")
    assert.strictEqual(pageUrl(BASE, "a/b/Note"), "https://wiki.xeusnguyen.xyz/a/b/Note")
    assert.strictEqual(pageUrl(BASE, "a/b/Note", "#h"), "https://wiki.xeusnguyen.xyz/a/b/Note#h")
  })
  test("parentheses are encoded so markdown links do not break", () => {
    assert.strictEqual(
      pageUrl(BASE, "x/Setup-(old)"),
      "https://wiki.xeusnguyen.xyz/x/Setup-%28old%29",
    )
  })
})

describe("createResolver", () => {
  test("bare name, any case, with spaces and ampersands", () => {
    assert.strictEqual(resolve("Awesome Helm"), SLUGS[1])
    assert.strictEqual(resolve("awesome helm"), SLUGS[1])
    assert.strictEqual(resolve("Awesome AI & ML & Agentic"), SLUGS[4])
  })
  test("path-qualified name must match the slug tail", () => {
    assert.strictEqual(resolve("Containerization/Awesome Helm"), SLUGS[1])
    assert.strictEqual(resolve("Databases/Awesome Helm"), undefined)
  })
  test("ambiguous names pick the shortest path", () => {
    assert.strictEqual(resolve("Notes"), "Tech-Second-Brain/Cloud/Notes")
    assert.strictEqual(resolve("AWS/Notes"), "Tech-Second-Brain/Cloud/AWS/Notes")
  })
  test("unknown or folder-like targets do not resolve", () => {
    assert.strictEqual(resolve("Nope"), undefined)
    assert.strictEqual(resolve(""), undefined)
    assert.strictEqual(resolve("Containerization/"), undefined)
  })
})

describe("wikilinks", () => {
  test("plain, aliased, and heading links", () => {
    const r = run(
      "See [[Awesome Helm]], [[Awesome Helm|the Helm note]] and [[Awesome Helm#Install Helm]].",
    )
    assert.strictEqual(
      r.markdown,
      `See [Awesome Helm](${url(SLUGS[1])}), [the Helm note](${url(SLUGS[1])}) and ` +
        `[Awesome Helm > Install Helm](${url(SLUGS[1], "#install-helm")}).\n`,
    )
    assert.deepStrictEqual(r.unresolved, [])
  })

  test("escaped pipe used inside tables", () => {
    const r = run("| a | b |\n|---|---|\n| [[Awesome Helm\\|Helm]] | x |")
    assert.ok(r.markdown.includes(`[Helm](${url(SLUGS[1])})`), r.markdown)
  })

  test("slugs with & come out as --and--", () => {
    assert.ok(
      run("[[Awesome AI & ML & Agentic]]").markdown.includes(
        "AI--and--ML--and--Data-Engineer/Awesome-AI--and--ML--and--Agentic",
      ),
    )
  })

  test("unresolved links become plain text and are reported", () => {
    const r = run("Read [[Ghost Note|the ghost]] and [[Another Ghost]].")
    assert.strictEqual(r.markdown, "Read the ghost and Another Ghost.\n")
    assert.deepStrictEqual(r.unresolved, ["Ghost Note", "Another Ghost"])
  })

  test("same-page heading link uses the note's own URL", () => {
    assert.strictEqual(
      run("[[#Usage Notes]]").markdown,
      `[Usage Notes](${url(SELF, "#usage-notes")})\n`,
    )
  })

  test("block references drop the anchor", () => {
    assert.strictEqual(
      run("[[Awesome Helm#^abc123]]").markdown,
      `[Awesome Helm](${url(SLUGS[1])})\n`,
    )
  })

  test("text that is not a valid wikilink is left alone", () => {
    // Obsidian does not allow "]" inside a wikilink, so this is not one
    assert.strictEqual(run("[[Awesome Helm|a [b] c]]").markdown, "[[Awesome Helm|a [b] c]]\n")
  })
})

describe("embeds and images", () => {
  test("media embeds are dropped and counted, note embeds become links", () => {
    const r = run(
      "Before\n\n![[diagram.png|center]]\n\n![[Awesome Helm]]\n\n![[Awesome Helm|300]]\n\nAfter",
    )
    assert.strictEqual(
      r.markdown,
      `Before\n\n[Awesome Helm](${url(SLUGS[1])})\n\n[Awesome Helm](${url(SLUGS[1])})\n\nAfter\n`,
    )
    assert.strictEqual(r.dropped, 1)
  })

  test("local markdown images are dropped, external ones kept", () => {
    const r = run("![local](Assets/pod.svg) ![ext](https://example.com/a.png)")
    // the dropped image leaves a leading space, which the final trim removes
    assert.strictEqual(r.markdown, "![ext](https://example.com/a.png)\n")
    assert.strictEqual(r.dropped, 1)
  })

  test("excalidraw and pdf embeds are dropped", () => {
    const r = run("![[Designs/Flow.excalidraw]]\n![[paper.pdf]]")
    assert.strictEqual(r.markdown, "\n")
    assert.strictEqual(r.dropped, 2)
  })
})

describe("code is never touched", () => {
  test("fenced blocks, including nested and tilde fences", () => {
    const src = [
      "Link [[Awesome Helm]]",
      "```bash",
      "echo '[[Awesome Helm]] ![[x.png]]'",
      "```",
      "~~~md",
      "[[Awesome Helm]]",
      "~~~",
      "````",
      "```",
      "[[Awesome Helm]]",
      "```",
      "````",
      "after [[Awesome Helm]]",
    ].join("\n")
    const out = run(src).markdown
    const lines = out.split("\n")
    assert.ok(lines[0].startsWith("Link [Awesome Helm]("))
    assert.strictEqual(lines[2], "echo '[[Awesome Helm]] ![[x.png]]'")
    assert.strictEqual(lines[5], "[[Awesome Helm]]")
    assert.strictEqual(lines[9], "[[Awesome Helm]]")
    assert.ok(lines[12].startsWith("after [Awesome Helm]("))
  })

  test("inline code is untouched, text around it is converted", () => {
    const out = run("Use `[[Awesome Helm]]` or [[Awesome Helm]].").markdown
    assert.ok(out.startsWith("Use `[[Awesome Helm]]` or [Awesome Helm]("), out)
  })

  test("inline code inside a wikilink does not break the link", () => {
    // found in real notes: [[Note#Heading with `code`|alias with `code`]]
    const out = run("See [[Awesome Helm#Use `helm` here|Use `helm` here]] now.").markdown
    assert.strictEqual(out, `See [Use \`helm\` here](${url(SLUGS[1], "#use-helm-here")}) now.\n`)
  })

  test("a wikilink inside inline code stays code even when a real link follows", () => {
    const out = run("`[[Awesome Helm]]` and [[Awesome Helm|x]] and `y`").markdown
    assert.strictEqual(out, `\`[[Awesome Helm]]\` and [x](${url(SLUGS[1])}) and \`y\`\n`)
  })

  test("an unterminated fence stays code to the end", () => {
    const out = run("```\n[[Awesome Helm]]\nstill code").markdown
    assert.strictEqual(out, "```\n[[Awesome Helm]]\nstill code\n")
  })
})

describe("cleanup", () => {
  test("comments removed, blank-line runs collapsed, frontmatter stripped", () => {
    const r = run("---\ntitle: T\n---\n\nIntro %%hidden%%\n\n\n\n\nEnd")
    assert.strictEqual(r.markdown, "Intro \n\nEnd\n")
  })

  test("callouts and ordinary markdown are left as they are", () => {
    const src = ">[!quote]\n>Hello **world**\n\n- a\n- b\n\n| x | y |\n|---|---|\n| 1 | 2 |"
    assert.strictEqual(run(src).markdown, src + "\n")
  })
})
