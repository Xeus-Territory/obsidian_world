/**
 * One shared rule for "which pages take part in the AI-facing features".
 *
 * Used by both the LlmsTxt emitter (llms.txt + topic bundles) and the PageActions
 * component (Copy / Download / Open-in buttons) so the two switches can never drift apart.
 *
 * Page-level switches live in frontmatter:
 *   llms: false        -> left out of llms.txt and the topic bundles
 *   ai-actions: false  -> no PageActions row on that page
 * They are independent of each other. Folder scope (include / exclude) applies to both.
 *
 * This file must stay isomorphic (no node libs): components import it too.
 */

export interface AiScope {
  /** Slug prefixes (path-segment aligned) that are in scope. Empty / undefined = everything. */
  include?: string[]
  /** Slug prefixes that are out of scope. Always wins over `include`. */
  exclude?: string[]
}

type Frontmatter = { [key: string]: unknown } | undefined

const OFF_WORDS = new Set(["false", "no", "off", "0"])

/**
 * Tolerant boolean parsing for frontmatter flags. This repo already writes `draft: "true"`
 * (a quoted string), so a flag may arrive as a boolean or as a string.
 * Only an explicit "off" value turns the flag off; anything missing or unrecognised keeps the default.
 */
export function flagEnabled(value: unknown, fallback = true): boolean {
  if (value === undefined || value === null) return fallback
  if (typeof value === "boolean") return value
  if (typeof value === "number") return value !== 0
  if (typeof value === "string") {
    const v = value.trim().toLowerCase()
    if (v === "") return fallback
    if (OFF_WORDS.has(v)) return false
    return true
  }
  return fallback
}

function normalisePrefix(p: string): string {
  return p.trim().replace(/^\/+/, "").replace(/\/+$/, "")
}

function matchesPrefix(slug: string, prefix: string): boolean {
  const p = normalisePrefix(prefix)
  if (p === "") return false
  // path-segment aligned: "Tech-Second-Brain" must not match "Tech-Second-Brainstorm/x"
  return slug === p || slug.startsWith(p + "/")
}

/** Is this slug inside the configured folder scope? */
export function inScope(slug: string, scope: AiScope = {}): boolean {
  const include = (scope.include ?? []).filter((p) => normalisePrefix(p) !== "")
  const exclude = scope.exclude ?? []
  if (exclude.some((p) => matchesPrefix(slug, p))) return false
  if (include.length === 0) return true
  return include.some((p) => matchesPrefix(slug, p))
}

/** Should this page appear in llms.txt and the topic bundles? */
export function isListedInLlms(slug: string, frontmatter: Frontmatter, scope: AiScope): boolean {
  return inScope(slug, scope) && flagEnabled(frontmatter?.["llms"])
}

/** Should this page show the PageActions row? */
export function showsActions(slug: string, frontmatter: Frontmatter, scope: AiScope): boolean {
  return inScope(slug, scope) && flagEnabled(frontmatter?.["ai-actions"])
}
