import fs from "fs"
import path from "path"
import { QuartzEmitterPlugin } from "../types"
import { write } from "./helpers"
import { FilePath, FullSlug } from "../../util/path"
import { AiScope, isListedInLlms } from "../../util/aiAccess"
import { createResolver, pageUrl, toAgentMarkdown } from "../../util/agentMarkdown"

export interface LlmsTxtOptions extends AiScope {
  /** Master switch. false = emit nothing. */
  enabled: boolean
  /** One-paragraph description shown under the title in llms.txt. */
  summary?: string
  /** A bundle is split once its text grows past this many characters (~4 chars per token). */
  bundleMaxChars: number
  /** Notes at or above this many (estimated) tokens get a size hint in llms.txt. */
  largeNoteTokens: number
}

const defaultOptions: LlmsTxtOptions = {
  enabled: true,
  include: [],
  exclude: [],
  bundleMaxChars: 400_000,
  largeNoteTokens: 20_000,
}

export interface Entry {
  slug: string
  /** path segments below the scope root, e.g. ["Cloud", "AWS", "Note"] */
  rel: string[]
  title: string
  description: string
  tags: string[]
  url: string
  /** the note rendered as one bundle section (header + converted body) */
  block: string
  tokens: number
}

export interface Bundle {
  name: string
  label: string
  entries: Entry[]
  chars: number
}

const estimateTokens = (chars: number) => Math.ceil(chars / 4)
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim()
// Quartz stores descriptions HTML-escaped ("&amp;"); this is plain text, so undo that
const HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  "#39": "'",
  apos: "'",
  nbsp: " ",
}
const decodeEntities = (s: string) =>
  s.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_m, e: string) => HTML_ENTITIES[e])
const formatTokens = (t: number) =>
  t >= 1_000_000 ? `${(t / 1_000_000).toFixed(1)}M` : `${Math.round(t / 1000)}K`
const trimTo = (s: string, n: number) => (s.length <= n ? s : s.slice(0, n - 1).trimEnd() + "…")
const compareStr = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0)

/** "AI--and--ML--and--Data-Engineer" -> "ai-and-ml-and-data-engineer" */
const fileSafe = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "misc"

/** Which include-prefix (if any) is this slug under? The remainder is its path below the root. */
function relativeSegments(slug: string, include: string[] | undefined): string[] {
  const roots = (include ?? []).map((p) => p.trim().replace(/^\/+|\/+$/g, "")).filter(Boolean)
  const root = roots.find((p) => slug === p || slug.startsWith(p + "/"))
  const rest = root ? slug.slice(root.length).replace(/^\//, "") : slug
  return rest.split("/").filter(Boolean)
}

function entryBlock(e: { title: string; url: string; tags: string[] }, body: string): string {
  const lines = [`# ${e.title}`, "", `Source: ${e.url}`]
  if (e.tags.length > 0) lines.push(`Tags: ${e.tags.join(", ")}`)
  return `---\n\n${lines.join("\n")}\n\n${body.trim()}\n`
}

/**
 * Split entries into bundles no bigger than `cap` characters.
 * Strategy: one bundle per top folder; an oversized folder splits by its next sub-folder level
 * (direct children go to an "other" bundle); when no folder levels are left it is chunked into
 * "-part-N" files. A single note larger than the cap simply gets a file of its own.
 */
export function planBundles(
  entries: Entry[],
  prefix: string[],
  depth: number,
  cap: number,
  label: string[],
): Bundle[] {
  const total = entries.reduce((n, e) => n + e.block.length, 0)
  // the top level must not be called plain "llms": that file name belongs to the index (llms.txt)
  const name = prefix.length === 0 ? "llms-all" : ["llms", ...prefix.map(fileSafe)].join("-")
  const title = label.length > 0 ? label.join(" / ") : "All notes"
  if (total <= cap) return [{ name, label: title, entries, chars: total }]

  const buckets = new Map<string, Entry[]>()
  for (const e of entries) {
    // e.rel ends with the note itself, so a folder level exists only if rel is longer than depth+1
    const key = e.rel.length > depth + 1 ? e.rel[depth] : ""
    const list = buckets.get(key)
    if (list) list.push(e)
    else buckets.set(key, [e])
  }

  const onlyDirectNotes = buckets.size === 1 && buckets.has("")
  if (onlyDirectNotes) {
    const parts: Bundle[] = []
    let cur: Entry[] = []
    let curChars = 0
    const flush = () => {
      if (cur.length === 0) return
      const n = parts.length + 1
      parts.push({
        name: `${name}-part-${n}`,
        label: `${title} (part ${n})`,
        entries: cur,
        chars: curChars,
      })
      cur = []
      curChars = 0
    }
    for (const e of entries) {
      if (cur.length > 0 && curChars + e.block.length > cap) flush()
      cur.push(e)
      curChars += e.block.length
    }
    flush()
    return parts
  }

  const out: Bundle[] = []
  const keys = [...buckets.keys()].sort(compareStr)
  for (const key of keys) {
    const sub = buckets.get(key)!
    if (key === "")
      out.push(...planBundles(sub, [...prefix, "other"], depth + 1, cap, [...label, "other"]))
    else
      out.push(
        ...planBundles(sub, [...prefix, key], depth + 1, cap, [
          ...label,
          key.replace(/-+/g, " ").trim(),
        ]),
      )
  }
  return out
}

/** Bundle names must be unique; two folders can collapse to the same safe name. */
export function uniqueNames(bundles: Bundle[]): Bundle[] {
  const seen = new Map<string, number>()
  return bundles.map((b) => {
    const n = (seen.get(b.name) ?? 0) + 1
    seen.set(b.name, n)
    return n === 1 ? b : { ...b, name: `${b.name}-${n}` }
  })
}

export const LlmsTxt: QuartzEmitterPlugin<Partial<LlmsTxtOptions>> = (userOpts) => {
  const opts: LlmsTxtOptions = { ...defaultOptions, ...userOpts }
  return {
    name: "LlmsTxt",
    getQuartzComponents() {
      return []
    },
    async emit(ctx, content, _resources) {
      if (!opts.enabled) return []
      const cfg = ctx.cfg.configuration
      const baseUrl = cfg.baseUrl
      if (!baseUrl) {
        console.warn("LlmsTxt: baseUrl is not set in quartz.config.ts, skipping llms.txt")
        return []
      }

      const resolve = createResolver(ctx.allSlugs as string[])
      const entries: Entry[] = []
      const unresolved = new Map<string, number>()
      let readFromDisk = 0

      for (const [_tree, file] of content) {
        const slug = file.data.slug as string | undefined
        if (!slug || !isListedInLlms(slug, file.data.frontmatter, opts)) continue

        // file.value is the source markdown. Notes are parsed in worker threads, so make sure it
        // survived the trip back; if not, read the original file instead.
        let source = typeof file.value === "string" ? file.value : String(file.value ?? "")
        if (source.trim() === "" && file.data.relativePath) {
          source = await fs.promises.readFile(
            path.join(ctx.argv.directory, file.data.relativePath),
            "utf8",
          )
          readFromDisk++
        }

        const fm = file.data.frontmatter
        const title = oneLine(String(fm?.title ?? slug.split("/").pop() ?? slug))
        const tags = Array.isArray(fm?.tags) ? fm.tags.map(String) : []
        const url = pageUrl(baseUrl, slug)
        const converted = toAgentMarkdown(source, { baseUrl, selfSlug: slug, resolve })
        converted.unresolved.forEach((u) => unresolved.set(u, (unresolved.get(u) ?? 0) + 1))
        const block = entryBlock({ title, url, tags }, converted.markdown)

        entries.push({
          slug,
          rel: relativeSegments(slug, opts.include),
          title,
          description: trimTo(oneLine(decodeEntities(file.data.description ?? "")), 220),
          tags,
          url,
          block,
          tokens: estimateTokens(block.length),
        })
      }
      if (entries.length === 0) return []
      entries.sort((a, b) => compareStr(a.slug, b.slug))

      const bundles = uniqueNames(planBundles(entries, [], 0, opts.bundleMaxChars, []))
      const emitted: FilePath[] = []

      for (const b of bundles) {
        const header =
          `# ${cfg.pageTitle}: ${b.label}\n\n` +
          `> ${b.entries.length} notes from ${pageUrl(baseUrl, "index")} concatenated as markdown. ` +
          `Each note starts with "---", its title and its Source URL. Index of everything: https://${baseUrl}/llms.txt\n\n`
        emitted.push(
          await write({
            ctx,
            slug: b.name as FullSlug,
            ext: ".txt",
            content: header + b.entries.map((e) => e.block).join("\n"),
          }),
        )
      }

      // ---- llms.txt (llmstxt.org shape): title, summary, then H2 sections of links ----
      const lines: string[] = [`# ${cfg.pageTitle}`, ""]
      lines.push(`> ${opts.summary ?? `Notes published at https://${baseUrl}`}`, "")
      lines.push(
        "How to use this index: pick a topic bundle for broad context (each is plain markdown, sized to fit " +
          "in one prompt), or open a single page below; the [llms-*.txt] tag at the end of each page line " +
          "names the bundle that contains it. There is no single full-text file because the whole " +
          `wiki is roughly ${formatTokens(entries.reduce((n, e) => n + e.tokens, 0))} tokens.`,
        "",
      )
      lines.push("## Topic bundles", "")
      for (const b of bundles) {
        const tokens = Math.round(estimateTokens(b.chars) / 1000)
        lines.push(
          `- [${b.label}](https://${baseUrl}/${b.name}.txt): ${b.entries.length} notes, ~${tokens}K tokens`,
        )
      }
      lines.push("")

      // which bundle file holds each page, so a reader can jump from a page line to its bundle
      const bundleOf = new Map<string, string>()
      for (const b of bundles) for (const e of b.entries) bundleOf.set(e.slug, b.name)

      const sections = new Map<string, Entry[]>()
      for (const e of entries) {
        const key = e.rel.length > 1 ? e.rel[0] : "Other"
        const list = sections.get(key)
        if (list) list.push(e)
        else sections.set(key, [e])
      }
      for (const key of [...sections.keys()].sort(compareStr)) {
        lines.push(`## ${key.replace(/-+/g, " ").trim()}`, "")
        for (const e of sections.get(key)!) {
          const hint =
            e.tokens >= opts.largeNoteTokens ? ` (~${Math.round(e.tokens / 1000)}K tokens)` : ""
          const inBundle = ` [${bundleOf.get(e.slug)}.txt]`
          lines.push(
            `- [${e.title}](${e.url}): ${e.description || "No description."}${hint}${inBundle}`,
          )
        }
        lines.push("")
      }
      emitted.push(
        await write({ ctx, slug: "llms" as FullSlug, ext: ".txt", content: lines.join("\n") }),
      )

      if (ctx.argv.verbose) {
        const top = [...unresolved.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10)
        console.log(
          `LlmsTxt: ${entries.length} notes, ${bundles.length} bundles, ` +
            `${readFromDisk} read from disk, ${unresolved.size} unresolved wikilink targets` +
            (top.length ? `: ${top.map(([t, n]) => `${t} (${n})`).join("; ")}` : ""),
        )
      }
      return emitted
    },
  }
}
