const targets = [5000, 10000, 30000, 100000]

function progress(packs) {
  if (!Number.isSafeInteger(packs) || packs < 0) {
    throw new RangeError("Expected a nonnegative whole pack count")
  }

  const next = targets.find(t => t > packs)
  if (next === undefined) return { packs, complete: true }

  const rounded = (100 * packs / next).toFixed(2)
  const remaining = next - packs
  return {
    packs,
    next,
    remaining,
    label: rounded === "100.00"
      ? remaining + (remaining === 1 ? " pack left" : " packs left")
      : rounded + "%"
  }
}

if (typeof module !== "undefined") module.exports = { progress, targets }
