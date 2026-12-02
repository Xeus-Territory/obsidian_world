import test, { describe } from "node:test"
import assert from "node:assert"
import { flagEnabled, inScope, isListedInLlms, showsActions } from "./aiAccess"

describe("flagEnabled", () => {
  test("missing values keep the default", () => {
    assert.strictEqual(flagEnabled(undefined), true)
    assert.strictEqual(flagEnabled(null), true)
    assert.strictEqual(flagEnabled(""), true)
    assert.strictEqual(flagEnabled("   "), true)
    assert.strictEqual(flagEnabled(undefined, false), false)
  })

  test("explicit off values turn it off, including the repo's quoted-string style", () => {
    assert.strictEqual(flagEnabled(false), false)
    assert.strictEqual(flagEnabled("false"), false)
    assert.strictEqual(flagEnabled("FALSE"), false)
    assert.strictEqual(flagEnabled(" no "), false)
    assert.strictEqual(flagEnabled("off"), false)
    assert.strictEqual(flagEnabled(0), false)
  })

  test("everything else stays on", () => {
    assert.strictEqual(flagEnabled(true), true)
    assert.strictEqual(flagEnabled("true"), true)
    assert.strictEqual(flagEnabled("yes"), true)
    assert.strictEqual(flagEnabled(1), true)
    assert.strictEqual(flagEnabled("whatever"), true)
    assert.strictEqual(flagEnabled({}), true)
  })
})

describe("inScope", () => {
  test("no scope means everything", () => {
    assert.strictEqual(inScope("anything/here"), true)
    assert.strictEqual(inScope("anything/here", {}), true)
    assert.strictEqual(inScope("anything/here", { include: [], exclude: [] }), true)
  })

  test("include matches whole path segments only", () => {
    const scope = { include: ["Tech-Second-Brain"] }
    assert.strictEqual(inScope("Tech-Second-Brain/Cloud/AWS", scope), true)
    assert.strictEqual(inScope("Tech-Second-Brain", scope), true)
    assert.strictEqual(inScope("Tech-Second-Brainstorm/x", scope), false)
    assert.strictEqual(inScope("Art-Second-Brain/Music/x", scope), false)
    assert.strictEqual(inScope("Recap/x", scope), false)
    assert.strictEqual(inScope("index", scope), false)
  })

  test("exclude always wins and can prune sub-folders", () => {
    const scope = {
      include: ["Tech-Second-Brain"],
      exclude: ["Tech-Second-Brain/Personal/Designs"],
    }
    assert.strictEqual(inScope("Tech-Second-Brain/Personal/Kubewekend/S1", scope), true)
    assert.strictEqual(inScope("Tech-Second-Brain/Personal/Designs/x", scope), false)
    assert.strictEqual(inScope("Tech-Second-Brain/Personal/Designs2/x", scope), true)
  })

  test("prefixes tolerate stray slashes and blanks", () => {
    assert.strictEqual(inScope("Tech-Second-Brain/a", { include: ["/Tech-Second-Brain/"] }), true)
    assert.strictEqual(inScope("Tech-Second-Brain/a", { include: ["", "  "] }), true)
    assert.strictEqual(inScope("Tech-Second-Brain/a", { exclude: [""] }), true)
  })

  test("slugs are case sensitive, like Quartz slugs", () => {
    assert.strictEqual(inScope("tech-second-brain/a", { include: ["Tech-Second-Brain"] }), false)
  })
})

describe("page-level switches", () => {
  const scope = { include: ["Tech-Second-Brain"] }
  const slug = "Tech-Second-Brain/Containerization/Awesome-Helm"

  test("defaults: in-scope pages are listed and show actions", () => {
    assert.strictEqual(isListedInLlms(slug, {}, scope), true)
    assert.strictEqual(showsActions(slug, {}, scope), true)
    assert.strictEqual(isListedInLlms(slug, undefined, scope), true)
  })

  test("llms: false only affects the listing", () => {
    const fm = { llms: false }
    assert.strictEqual(isListedInLlms(slug, fm, scope), false)
    assert.strictEqual(showsActions(slug, fm, scope), true)
  })

  test("ai-actions: false only affects the buttons", () => {
    const fm = { "ai-actions": false }
    assert.strictEqual(isListedInLlms(slug, fm, scope), true)
    assert.strictEqual(showsActions(slug, fm, scope), false)
  })

  test("quoted-string flags work", () => {
    assert.strictEqual(isListedInLlms(slug, { llms: "false" }, scope), false)
    assert.strictEqual(showsActions(slug, { "ai-actions": "false" }, scope), false)
  })

  test("out-of-scope pages get neither, regardless of flags", () => {
    const art = "Art-Second-Brain/Music/Playlist"
    assert.strictEqual(isListedInLlms(art, { llms: true }, scope), false)
    assert.strictEqual(showsActions(art, { "ai-actions": true }, scope), false)
  })
})
