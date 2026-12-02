/**
 * Client side of PageActions: turn the rendered article back into markdown in the browser,
 * so no per-page .md file has to be published. Deliberately dependency-free: this script ships
 * on every page, so it stays small.
 *
 * Only what Quartz actually renders is handled: headings, paragraphs, lists (nested, tasks),
 * code blocks, tables, blockquotes + Obsidian callouts, links, emphasis and KaTeX math.
 * Images are dropped, like in the build-time bundles (they carry no text).
 */

const SKIP_TAGS = new Set(["script", "style", "noscript", "svg", "button", "img", "nav", "input"])
const SKIP_CLASSES = ["page-actions", "clipboard-button", "lightbox-trigger", "callout-icon"]
const BLOCK_TAGS = new Set([
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "pre",
  "blockquote",
  "table",
  "hr",
  "div",
  "section",
  "article",
  "details",
  "summary",
  "figure",
  "figcaption",
  "header",
  "footer",
  "aside",
  "main",
  "dl",
])

const collapse = (s: string) => s.replace(/\s+/g, " ")

function shouldSkip(el: Element): boolean {
  if (SKIP_TAGS.has(el.tagName.toLowerCase())) return true
  if (el.getAttribute("aria-hidden") === "true") return true
  if (el.getAttribute("role") === "anchor") return true // the "#" links Quartz puts in headings
  return SKIP_CLASSES.some((c) => el.classList.contains(c))
}

function texOf(el: Element): string {
  return el.querySelector('annotation[encoding="application/x-tex"]')?.textContent?.trim() ?? ""
}

function codeSpan(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((m) => m.length))
  const fence = "`".repeat(longest + 1)
  const pad = text.startsWith("`") || text.endsWith("`") ? " " : ""
  return `${fence}${pad}${text}${pad}${fence}`
}

function wrapInline(inner: string, mark: string): string {
  const m = inner.match(/^(\s*)([\s\S]*?)(\s*)$/)!
  return m[2] ? `${m[1]}${mark}${m[2]}${mark}${m[3]}` : inner
}

function indent(text: string, by: number): string {
  const pad = " ".repeat(by)
  return text
    .split("\n")
    .map((l) => (l.trim() === "" ? "" : pad + l))
    .join("\n")
}

function inlineChildren(parent: Node): string {
  let out = ""
  parent.childNodes.forEach((n) => (out += inlineNode(n)))
  return out
}

function inlineNode(n: Node): string {
  if (n.nodeType === Node.TEXT_NODE) return collapse(n.textContent ?? "")
  if (n.nodeType !== Node.ELEMENT_NODE) return ""
  const el = n as HTMLElement
  if (shouldSkip(el)) return ""

  if (el.classList.contains("katex-display")) return `\n\n$$\n${texOf(el)}\n$$\n\n`
  if (el.classList.contains("katex")) return `$${texOf(el)}$`

  switch (el.tagName.toLowerCase()) {
    case "strong":
    case "b":
      return wrapInline(inlineChildren(el), "**")
    case "em":
    case "i":
      return wrapInline(inlineChildren(el), "*")
    case "del":
    case "s":
      return wrapInline(inlineChildren(el), "~~")
    case "code":
      return codeSpan(el.textContent ?? "")
    case "br":
      return "  \n"
    case "a": {
      const text = collapse(inlineChildren(el)).trim()
      const href = el.getAttribute("href")
      if (!href || !text) return text
      try {
        return `[${text}](${new URL(href, location.href).href.replace(/\(/g, "%28").replace(/\)/g, "%29")})`
      } catch {
        return text
      }
    }
    default:
      return inlineChildren(el)
  }
}

function blocksOf(nodes: Node[]): string {
  const parts: string[] = []
  let buf = ""
  const flush = () => {
    const t = buf.trim()
    if (t) parts.push(t)
    buf = ""
  }
  for (const n of nodes) {
    if (n.nodeType === Node.TEXT_NODE) {
      buf += collapse(n.textContent ?? "")
    } else if (n.nodeType === Node.ELEMENT_NODE) {
      const el = n as HTMLElement
      if (shouldSkip(el)) continue
      const tag = el.tagName.toLowerCase()
      if (BLOCK_TAGS.has(tag) && !el.classList.contains("katex-display")) {
        flush()
        const md = blockNode(el, tag)
        if (md) parts.push(md)
      } else {
        buf += inlineNode(el)
      }
    }
  }
  flush()
  return parts.join("\n\n")
}

function blockNode(el: HTMLElement, tag: string): string {
  if (/^h[1-6]$/.test(tag)) {
    const text = collapse(inlineChildren(el)).trim()
    return text ? `${"#".repeat(Number(tag[1]))} ${text}` : ""
  }
  switch (tag) {
    case "p":
      return inlineChildren(el).trim()
    case "ul":
    case "ol":
      return listNode(el)
    case "pre":
      return preNode(el)
    case "blockquote":
      return quoteNode(el)
    case "table":
      return tableNode(el)
    case "hr":
      return "---"
    case "figure": {
      const pre = el.querySelector("pre")
      if (el.hasAttribute("data-rehype-pretty-code-figure") && pre) {
        const title = el.querySelector("figcaption[data-rehype-pretty-code-title]")?.textContent
        return preNode(pre as HTMLElement, title?.trim())
      }
      return blocksOf(Array.from(el.childNodes))
    }
    default:
      return blocksOf(Array.from(el.childNodes))
  }
}

function listNode(list: HTMLElement): string {
  const ordered = list.tagName.toLowerCase() === "ol"
  const start = Number(list.getAttribute("start") ?? "1") || 1
  const items: string[] = []
  let i = 0
  for (const li of Array.from(list.children)) {
    if (li.tagName.toLowerCase() !== "li" || shouldSkip(li)) continue
    const marker = ordered ? `${start + i}. ` : "- "
    i++
    const lead: Node[] = []
    const nested: string[] = []
    let task = ""
    for (const child of Array.from(li.childNodes)) {
      const c = child as HTMLElement
      if (child.nodeType === Node.ELEMENT_NODE) {
        const t = c.tagName.toLowerCase()
        if (t === "input" && c.getAttribute("type") === "checkbox") {
          task = (c as HTMLInputElement).checked ? "[x] " : "[ ] "
          continue
        }
        if (t === "ul" || t === "ol") {
          nested.push(listNode(c))
          continue
        }
      }
      lead.push(child)
    }
    const body = blocksOf(lead)
    let text = marker + task + indent(body, marker.length).slice(marker.length)
    if (nested.length) text += "\n" + indent(nested.join("\n"), marker.length)
    items.push(text.trimEnd())
  }
  return items.join("\n")
}

function preNode(pre: HTMLElement, title?: string): string {
  const code = pre.querySelector("code")
  const lang = pre.getAttribute("data-language") ?? code?.getAttribute("data-language") ?? ""
  const text = (code ?? pre).textContent?.replace(/\n+$/, "") ?? ""
  const longest = Math.max(2, ...(text.match(/`{3,}/g) ?? []).map((m) => m.length))
  const fence = "`".repeat(longest + 1)
  const info = title ? `${lang} title="${title}"`.trim() : lang
  return `${fence}${info}\n${text}\n${fence}`
}

function quoteNode(el: HTMLElement): string {
  const prefix = (text: string) =>
    text
      .split("\n")
      .map((l) => (l === "" ? ">" : `> ${l}`))
      .join("\n")

  const kind = el.getAttribute("data-callout")
  if (kind) {
    // Obsidian callout: keep the `> [!kind] Title` form so the structure survives
    const title = collapse(el.querySelector(".callout-title-inner")?.textContent ?? "").trim()
    // non-foldable callouts have no .callout-content wrapper: the body is whatever follows the title
    const wrapped = el.querySelector(":scope > .callout-content")
    const bodyNodes = wrapped
      ? Array.from(wrapped.childNodes)
      : Array.from(el.childNodes).filter(
          (n) => !(n instanceof HTMLElement && n.classList.contains("callout-title")),
        )
    const body = blocksOf(bodyNodes)
    return prefix(`[!${kind}]${title ? " " + title : ""}${body ? "\n" + body : ""}`)
  }
  return prefix(blocksOf(Array.from(el.childNodes)))
}

function tableNode(table: HTMLElement): string {
  const rows = Array.from(table.querySelectorAll("tr")).map((tr) =>
    Array.from(tr.children)
      .filter((c) => !shouldSkip(c))
      .map((c) => collapse(inlineChildren(c)).trim().replace(/\|/g, "\\|")),
  )
  if (rows.length === 0) return ""
  const width = Math.max(...rows.map((r) => r.length))
  const fmt = (r: string[]) => `| ${[...r, ...Array(width - r.length).fill("")].join(" | ")} |`
  const sep = `| ${Array(width).fill("---").join(" | ")} |`
  return [fmt(rows[0]), sep, ...rows.slice(1).map(fmt)].join("\n")
}

/** The whole page as markdown: title, source URL, tags, then the article body. */
function pageToMarkdown(): string {
  const article = document.querySelector("article.popover-hint")
  if (!article) throw new Error("article not found")
  const title = (document.querySelector(".article-title")?.textContent ?? document.title).trim()
  const tags = Array.from(document.querySelectorAll(".tags .tag-link"))
    .map((a) => (a.textContent ?? "").trim().replace(/^#/, ""))
    .filter(Boolean)
  const head = [`# ${title}`, "", `Source: ${location.origin}${location.pathname}`]
  if (tags.length) head.push(`Tags: ${tags.join(", ")}`)
  const body = blocksOf(Array.from(article.childNodes)).replace(/\n{3,}/g, "\n\n")
  return head.join("\n") + "\n\n" + body.trim() + "\n"
}

async function writeClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // insecure context or permission denied: fall back to the old selection trick
    const ta = document.createElement("textarea")
    ta.value = text
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none"
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand("copy")
    ta.remove()
    if (!ok) throw new Error("copy failed")
  }
}

/** Markdown plus a short instruction, for people pasting into any chatbot: they only add a question. */
function pageWithInstructions(): string {
  return (
    "Below is a page from a personal tech wiki, in markdown. Use it to answer my question. " +
    "If the answer is not in the page, say so instead of guessing.\n\n" +
    "--- PAGE START ---\n\n" +
    pageToMarkdown() +
    "\n--- PAGE END ---\n\n" +
    "My question: "
  )
}

function downloadName(): string {
  const slug = document.body.dataset.slug ?? "page"
  const last = slug.split("/").pop() || "page"
  return last.replace(/[^\w.-]+/g, "-") + ".md"
}

function setup(row: HTMLElement) {
  const status = row.querySelector<HTMLElement>(".page-actions-status")
  let timer: number | undefined
  const say = (msg: string) => {
    if (!status) return
    status.textContent = msg
    window.clearTimeout(timer)
    timer = window.setTimeout(() => (status.textContent = ""), 2500)
  }

  const toggle = row.querySelector<HTMLElement>(".page-actions-toggle")
  const menu = row.querySelector<HTMLElement>(".page-actions-menu")
  const setOpen = (open: boolean) => {
    if (!toggle || !menu) return
    menu.hidden = !open
    toggle.setAttribute("aria-expanded", String(open))
  }

  const onClick = async (ev: Event) => {
    const target = (ev.target as HTMLElement).closest<HTMLElement>("[data-action]")
    if (!target || !row.contains(target)) return
    const action = target.dataset.action
    if (action === "menu") {
      setOpen(!!menu?.hidden)
      return
    }
    setOpen(false)
    try {
      if (action === "copy") {
        await writeClipboard(pageToMarkdown())
        say("Copied page as markdown")
      } else if (action === "copy-prompt") {
        await writeClipboard(pageWithInstructions())
        say("Copied with instructions. Paste it into any AI and add your question.")
      } else if (action === "download") {
        const blob = new Blob([pageToMarkdown()], { type: "text/markdown;charset=utf-8" })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = downloadName()
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(url), 1000)
        say("Downloaded " + downloadName())
      } else if (action === "open") {
        // let the link open normally; also copy the prompt in case the site ignores the prefill
        const prompt = target.dataset.prompt
        if (prompt) {
          writeClipboard(prompt).then(
            () => say("Prompt copied. Paste it if the chat opens empty."),
            () => {},
          )
        }
      }
    } catch (err) {
      console.error(err)
      say("Sorry, that did not work")
    }
  }

  // close the menu on an outside click or Escape
  const onOutside = (ev: Event) => {
    if (menu && !menu.hidden && !row.contains(ev.target as Node)) setOpen(false)
  }
  const onKey = (ev: KeyboardEvent) => {
    if (ev.key === "Escape" && menu && !menu.hidden) {
      setOpen(false)
      toggle?.focus()
    }
  }

  row.addEventListener("click", onClick)
  document.addEventListener("click", onOutside)
  document.addEventListener("keydown", onKey)
  window.addCleanup(() => {
    row.removeEventListener("click", onClick)
    document.removeEventListener("click", onOutside)
    document.removeEventListener("keydown", onKey)
    window.clearTimeout(timer)
  })
}

document.addEventListener("nav", () => {
  document.querySelectorAll<HTMLElement>(".page-actions").forEach(setup)
})
