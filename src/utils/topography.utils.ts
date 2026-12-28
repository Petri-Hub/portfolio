const PERMUTATION_SEED = 3
const PERMUTATION_MULTIPLIER = 16807
const PERMUTATION_MODULUS = 2147483647

const createPermutation = (): number[] => {
  const table = Array.from({ length: 256 }, (_, index) => index)
  let seed = PERMUTATION_SEED

  for (let index = 255; index > 0; index -= 1) {
    seed = (seed * PERMUTATION_MULTIPLIER) % PERMUTATION_MODULUS
    const swapIndex = seed % (index + 1)
    const current = table[index]
    const target = table[swapIndex]

    if (current !== undefined && target !== undefined) {
      table[index] = target
      table[swapIndex] = current
    }
  }

  return [...table, ...table]
}

const permutation = createPermutation()

const fade = (value: number): number => {
  return value * value * value * (value * (value * 6 - 15) + 10)
}

const lerp = (start: number, end: number, amount: number): number => {
  return start + (end - start) * amount
}

const gradient = (hash: number, x: number, y: number, z: number): number => {
  const code = hash & 15
  const u = code < 8 ? x : y
  const v = code < 4 ? y : code === 12 || code === 14 ? x : z

  return ((code & 1) === 1 ? -u : u) + ((code & 2) === 2 ? -v : v)
}

const permAt = (index: number): number => {
  return permutation[index] ?? 0
}

const noise3d = (xInput: number, yInput: number, zInput: number): number => {
  const xFloor = Math.floor(xInput)
  const yFloor = Math.floor(yInput)
  const zFloor = Math.floor(zInput)
  const xIndex = xFloor & 255
  const yIndex = yFloor & 255
  const zIndex = zFloor & 255
  const x = xInput - xFloor
  const y = yInput - yFloor
  const z = zInput - zFloor
  const u = fade(x)
  const v = fade(y)
  const w = fade(z)

  const a = permAt(xIndex) + yIndex
  const aa = permAt(a) + zIndex
  const ab = permAt(a + 1) + zIndex
  const b = permAt(xIndex + 1) + yIndex
  const ba = permAt(b) + zIndex
  const bb = permAt(b + 1) + zIndex

  return lerp(
    lerp(
      lerp(gradient(permAt(aa), x, y, z), gradient(permAt(ba), x - 1, y, z), u),
      lerp(gradient(permAt(ab), x, y - 1, z), gradient(permAt(bb), x - 1, y - 1, z), u),
      v,
    ),
    lerp(
      lerp(gradient(permAt(aa + 1), x, y, z - 1), gradient(permAt(ba + 1), x - 1, y, z - 1), u),
      lerp(
        gradient(permAt(ab + 1), x, y - 1, z - 1),
        gradient(permAt(bb + 1), x - 1, y - 1, z - 1),
        u,
      ),
      v,
    ),
    w,
  )
}

/** How high the hidden map is at a place, from about -0.66 to 0.66. */
export const getElevation = (x: number, y: number, z: number): number => {
  return noise3d(x, y, z) * 0.75 + noise3d(x * 2.3 + 7, y * 2.3, z * 1.4) * 0.25
}
