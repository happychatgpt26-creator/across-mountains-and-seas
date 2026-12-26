const assert = require("node:assert/strict")
const { progress } = require("./progress.js")

for (const bad of [-1, "42", null, 0.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
  assert.throws(() => progress(bad), RangeError)
}
assert.deepEqual(progress(2056), { packs: 2056, next: 5000, remaining: 2944, label: "41.12%" })
assert.equal(progress(0).label, "0.00%")
assert.equal(progress(4999).label, "99.98%")
assert.equal(progress(5000).label, "50.00%")
assert.equal(progress(99999).label, "1 pack left")
assert.deepEqual(progress(100001), { packs: 100001, complete: true })

// Compare with explicit intervals rather than using find() a second time.
for (let n = 0; n <= 100001; n++) {
  const state = progress(n)
  assert.equal(state.packs, n)
  if (n >= 100000) {
    assert.equal(state.complete, true)
    assert.equal(state.next, undefined)
    continue
  }
  const expected = n < 5000 ? 5000 : n < 10000 ? 10000 : n < 30000 ? 30000 : 100000
  assert.equal(state.next, expected)
  assert.equal(state.remaining + state.packs, expected)
  assert.ok(state.remaining > 0)
  assert.notEqual(state.label, "100.00%")
}
console.log("OK · 100,002 whole counts and 7 invalid inputs checked.")
