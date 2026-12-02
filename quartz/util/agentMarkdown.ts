/**
 * Turn a note's source markdown into clean, self-contained markdown for AI consumption.
 *
 * Source text still contains Obsidian syntax that means nothing outside the vault:
 *   [[Note|Alias]]   [[Note#Heading]]   ![[image.png]]   ![[Other Note]]   %%comment%%
 * This rewrites links to absolute page URLs, drops embeds that cannot be read as text,
 * and leaves code (fenced blocks and inline code) byte-for-byte untouched.
 *
 * Build-time only (used by the LlmsTxt emitter for the topic bundles).
 */
import { slug as slugAnchor } from "github-slugger"
import { FilePath, FullSlug, simplifySlug, slugifyFilePath } from "./path"

export interface AgentMarkdownContext {
  /** Site host without scheme, e.g. "wiki.xeusnguyen.xyz" (same shape as cfg.baseUrl). */
  baseUrl: string
  /** Slug of the note being converted; used for same-page links like [[#Heading]]. */
  selfSlug: string
  /** Maps a wikilink target ("Awesome Helm", "Folder/Note") to a full slug, or undefined. */
  resolve: (target: string) => string | undefined
}

export interface AgentMarkdownResult {
  markdown: string
  /** Wikilink targets that did not resolve to any note (rendered as plain text). */
  unresolved: string[]
  /** Number of embeds / images removed because they carry no readable text. */
  dropped: number
}

const MEDIA_EXT =
  /\.(png|jpe?g|gif|svg|webp|avif|bmp|ico|pdf|mp3|wav|ogg|m4a|webm|mp4|mov|mkv|ogv|excalidraw)$/i
const SIZE_ALIAS = /^\d+(x\d+)?$/

/** Absolute URL of a page (or of an anchor on it). `index` maps to the site root. */
export function pageUrl(baseUrl: string, slug: string, anchor = ""): string {
  const simple = simplifySlug(slug as FullSlug)
  const path = simple === "/" ? "" : encodeURI(simple).replace(/\(/g, "%28").replace(/\)/g, "%29")
  return `https://${baseUrl}/${path}${anchor}`
}

/**
 * Build a wikilink resolver over every slug in the site, matching Quartz's
 * `markdownLinkResolution: "shortest"`: a bare name matches by last path segment
 * (case-insensitive, like Obsidian); a path-qualified name must match the slug's tail.
 * If several notes share a name, the one with the shortest path wins.
 */
export function createResolver(allSlugs: string[]): (target: string) => string | undefined {
  const exact = new Map<string, string>()
  const byLast = new Map<string, string[]>()
  for (const s of allSlugs) {
    exact.set(s.toLowerCase(), s)
    const last = s.split("/").pop()!.toLowerCase()
    const list = byLast.get(last)
    if (list) list.push(s)
    else byLast.set(last, [s])
  }
  const better = (a: string, b: string) => {
    const da = a.split("/").length
    const db = b.split("/").length
    return da !== db ? da - db : a < b ? -1 : 1
  }

  return (target: string) => {
    const t = target.trim()
    if (t === "" || t.endsWith("/")) return undefined
    const wanted = slugifyFilePath((t + ".md") as FilePath).toLowerCase()
    const hit = exact.get(wanted)
    if (hit) return hit
    const last = wanted.split("/").pop()!
    const tail = wanted.includes("/") ? "/" + wanted : undefined
    const candidates = (byLast.get(last) ?? []).filter(
      (s) => tail === undefined || s.toLowerCase().endsWith(tail),
    )
    return candidates.length === 0 ? undefined : candidates.sort(better)[0]
  }
}

export function stripFrontmatter(src: string): string {
  const text = src.replace(/^﻿/, "")
  const m = text.match(/^---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/)
  return m ? text.slice(m[0].length) : text
}

/** Split into alternating prose / code segments. Fenced blocks (``` or ~~~) are code. */
function splitFences(text: string): { code: boolean; text: string }[] {
  const out: { code: boolean; text: string }[] = []
  let buf: string[] = []
  let inFence = false
  let marker = ""
  const flush = (code: boolean) => {
    if (buf.length) out.push({ code, text: buf.join("\n") })
    buf = []
  }

  for (const line of text.split("\n")) {
    const m = line.match(/^\s*(`{3,}|~{3,})/)
    if (!inFence && m) {
      flush(false)
      inFence = true
      marker = m[1]
      buf.push(line)
    } else if (inFence) {
      buf.push(line)
      const close = line.match(/^\s*(`{3,}|~{3,})\s*$/)
      if (close && close[1][0] === marker[0] && close[1].length >= marker.length) {
        flush(true)
        inFence = false
      }
    } else {
      buf.push(line)
    }
  }
  flush(inFence) // an unterminated fence runs to the end of the note and stays code
  return out
}

function splitTargetAndAlias(inner: string): { target: string; alias?: string } {
  // inside tables Obsidian writes the alias separator as "\|"
  const parts = inner.split(/\\?\|/)
  const target = parts[0].trim()
  const alias = parts.slice(1).join("|").trim()
  return { target, alias: alias === "" ? undefined : alias }
}

const cleanLabel = (s: string) => s.replace(/[[\]]/g, "").replace(/\s+/g, " ").trim()

function convertProse(text: string, ctx: AgentMarkdownContext, res: AgentMarkdownResult): string {
  const toLink = (rawTarget: string, alias: string | undefined, forEmbed: boolean): string => {
    const hashAt = rawTarget.indexOf("#")
    const name = (hashAt === -1 ? rawTarget : rawTarget.slice(0, hashAt)).trim()
    const headingParts = hashAt === -1 ? [] : rawTarget.slice(hashAt + 1).split("#")
    const heading = (headingParts[headingParts.length - 1] ?? "").trim()
    const isBlockRef = heading.startsWith("^")
    const anchor = heading && !isBlockRef ? "#" + slugAnchor(heading) : ""
    const usableAlias = alias && !(forEmbed && SIZE_ALIAS.test(alias)) ? alias : undefined
    const shownHeading = isBlockRef ? "" : heading

    let label: string
    if (usableAlias) label = usableAlias
    else if (name && shownHeading) label = `${name} > ${shownHeading}`
    else label = name || shownHeading

    if (!name) {
      // same-page link: [[#Heading]]
      return anchor
        ? `[${cleanLabel(label)}](${pageUrl(ctx.baseUrl, ctx.selfSlug, anchor)})`
        : cleanLabel(label)
    }
    const slug = ctx.resolve(name)
    if (!slug) {
      res.unresolved.push(name)
      return cleanLabel(label)
    }
    return `[${cleanLabel(label)}](${pageUrl(ctx.baseUrl, slug, anchor)})`
  }

  // One left-to-right scan so the leftmost construct wins. That is what makes both of these work:
  //   `[[Note]]`                      inline code starts first -> left untouched
  //   [[Note#Heading with `code`]]    the link starts first    -> converted as a whole
  // Alternatives: 1 inline code, 2 embed, 3 wikilink, 4 local markdown image.
  const TOKEN =
    /(`[^`\n]*`)|!\[\[([^\]\n]+)\]\]|\[\[([^\]\n]+)\]\]|(!\[[^\]]*\]\((?!https?:|data:|\/\/)[^)\n]*\))/g

  const convert = (chunk: string): string =>
    chunk.replace(
      TOKEN,
      (match: string, code?: string, embed?: string, link?: string, localImage?: string) => {
        if (code !== undefined) return match
        if (embed !== undefined) {
          const { target, alias } = splitTargetAndAlias(embed)
          if (MEDIA_EXT.test(target.split("#")[0].trim())) {
            res.dropped++
            return ""
          }
          return toLink(target, alias, true)
        }
        if (link !== undefined) {
          const { target, alias } = splitTargetAndAlias(link)
          return toLink(target, alias, false)
        }
        // local markdown images are unreadable noise as text; external ones fall through unmatched
        if (localImage !== undefined) res.dropped++
        return ""
      },
    )

  return convert(text.replace(/%%[\s\S]*?%%/g, "")).replace(/\n{3,}/g, "\n\n")
}

export function toAgentMarkdown(source: string, ctx: AgentMarkdownContext): AgentMarkdownResult {
  const res: AgentMarkdownResult = { markdown: "", unresolved: [], dropped: 0 }
  const body = stripFrontmatter(source).replace(/\r\n/g, "\n")
  res.markdown =
    splitFences(body)
      .map((seg) => (seg.code ? seg.text : convertProse(seg.text, ctx, res)))
      .join("\n")
      .trim() + "\n"
  return res
}
