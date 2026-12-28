/** The part of the noise that is heard, from the lowest pitch to the highest. */
type Band = { low: number; high: number }

/** Two parts meeting: noise that is over almost at once, because plastic doesn't ring. */
type Hit = Band & { at: number; seconds: number; level: number }

/** Two parts rubbing against each other. */
type Slide = Band & { from: number; to: number; level: number }

export type PlugSound = {
  seconds: number
  /** Evens out the sounds, since a high one seems louder than a low one. */
  volume: number
  hits: readonly Hit[]
  slides: readonly Slide[]
}

const createNoise = (): number => Math.random() * 2 - 1

const getLoudest = (samples: Float32Array): number => {
  return samples.reduce((most, value) => Math.max(most, Math.abs(value)), 0) || 1
}

/** Cuts what is under and over the band, gently, so that no pitch stands out. */
const keepBand = (samples: Float32Array, { low, high }: Band, rate: number): Float32Array => {
  const lowStep = 1 - Math.exp((-2 * Math.PI * low) / rate)
  const highStep = 1 - Math.exp((-2 * Math.PI * high) / rate)
  let kept = samples

  for (let round = 0; round < 2; round += 1) {
    let under = 0
    let soft = 0

    kept = kept.map((value) => {
      under += (value - under) * lowStep
      soft += (value - under - soft) * highStep
      return soft
    })
  }

  return kept
}

const addSound = (
  samples: Float32Array,
  sound: Float32Array,
  at: number,
  level: number,
  rate: number,
): void => {
  const start = Math.round(at * rate)
  const loudest = getLoudest(sound)

  sound.forEach((value, index) => {
    const spot = start + index

    if (spot < samples.length) {
      samples[spot] = (samples[spot] ?? 0) + (value / loudest) * level
    }
  })
}

const renderHit = (hit: Hit, rate: number): Float32Array => {
  const noise = new Float32Array(Math.round(hit.seconds * 7 * rate)).map(
    (_, index) => createNoise() * Math.exp(-index / (hit.seconds * rate)),
  )

  return keepBand(noise, hit, rate)
}

/** Nothing slides evenly: it catches and lets go every few thousandths of a second. */
const renderSlide = (slide: Slide, rate: number): Float32Array => {
  const length = Math.round((slide.to - slide.from) * rate)
  let grip = 1

  const noise = new Float32Array(length).map((_, index) => {
    if (Math.random() < 350 / rate) {
      grip = Math.random() ** 2
    }

    return createNoise() * grip * Math.sin((Math.PI * index) / length)
  })

  return keepBand(noise, slide, rate)
}

/** Draws the sound sample by sample. */
export const renderPlugSound = (
  { seconds, volume, hits, slides }: PlugSound,
  rate: number,
): Float32Array<ArrayBuffer> => {
  const samples = new Float32Array(Math.round(seconds * rate))

  hits.forEach((hit) => addSound(samples, renderHit(hit, rate), hit.at, hit.level, rate))
  slides.forEach((slide) => {
    addSound(samples, renderSlide(slide, rate), slide.from, slide.level, rate)
  })

  const loudest = getLoudest(samples)

  return samples.map((value) => (value / loudest) * volume)
}
