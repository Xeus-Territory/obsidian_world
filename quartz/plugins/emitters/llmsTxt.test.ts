import test, { describe } from "node:test"
import assert from "node:assert"
import { Entry, planBundles, uniqueNames } from "./llmsTxt"

/** A fake note whose bundle block is `size` characters long. */
function note(slug: string, size: number): Entry {
  const rel = slug.replace(/^Root\//, "").split("/")
  return {
    slug,
    rel,
    title: rel[rel.length - 1],
    description: "",
    tags: [],
    url: `https://example.com/${slug}`,
    block: "x".repeat(size),
    tokens: Math.ceil(size / 4),
  }
}
const plan = (entries: Entry[], cap: number) => uniqueNames(planBundles(entries, [], 0, cap, []))
const names = (b: { name: string }[]) => b.map((x) => x.name)

describe("planBundles", () => {
  test("a scope that fits in one bundle is not named llms (that file is the index)", () => {
    const out = plan([note("Root/Cloud/A", 10), note("Root/Cloud/B", 10)], 1000)
    assert.deepStrictEqual(names(out), ["llms-all"])
    assert.strictEqual(out[0].entries.length, 2)
  })

  test("an oversized scope splits by top folder, small folders stay whole", () => {
    const out = plan(
      [note("Root/Cloud/A", 60), note("Root/Cloud/B", 60), note("Root/Databases/C", 30)],
      100,
    )
    assert.deepStrictEqual(names(out), ["llms-cloud-part-1", "llms-cloud-part-2", "llms-databases"])
  })

  test("an oversized folder splits by sub-folder, direct notes go to 'other'", () => {
    const out = plan(
      [note("Root/Cloud/AWS/A", 60), note("Root/Cloud/Azure/B", 60), note("Root/Cloud/Top", 30)],
      100,
    )
    assert.deepStrictEqual(names(out), ["llms-cloud-other", "llms-cloud-aws", "llms-cloud-azure"])
  })

  test("direct notes are chunked greedily into parts, nothing exceeds the cap", () => {
    const entries = ["A", "B", "C", "D", "E"].map((n) => note(`Root/Cloud/${n}`, 40))
    const out = plan(entries, 100)
    assert.deepStrictEqual(names(out), [
      "llms-cloud-part-1",
      "llms-cloud-part-2",
      "llms-cloud-part-3",
    ])
    assert.ok(out.every((b) => b.chars <= 100))
  })

  test("a single note bigger than the cap still gets a file of its own", () => {
    const out = plan(
      [note("Root/Cloud/Small", 10), note("Root/Cloud/Huge", 500), note("Root/Cloud/Tiny", 10)],
      100,
    )
    const huge = out.find((b) => b.entries.some((e) => e.title === "Huge"))!
    assert.strictEqual(huge.entries.length, 1)
    assert.strictEqual(
      out.reduce((n, b) => n + b.entries.length, 0),
      3,
    )
  })

  test("every note lands in exactly one bundle", () => {
    const entries = Array.from({ length: 30 }, (_, i) => note(`Root/F${i % 4}/N${i}`, 25))
    const all = plan(entries, 120).flatMap((b) => b.entries.map((e) => e.slug))
    assert.strictEqual(all.length, 30)
    assert.strictEqual(new Set(all).size, 30)
  })
})

describe("uniqueNames", () => {
  test("colliding bundle names get a numeric suffix", () => {
    const out = uniqueNames([
      { name: "llms-a", label: "x", entries: [], chars: 0 },
      { name: "llms-a", label: "y", entries: [], chars: 0 },
      { name: "llms-b", label: "z", entries: [], chars: 0 },
    ])
    assert.deepStrictEqual(names(out), ["llms-a", "llms-a-2", "llms-b"])
  })
})
