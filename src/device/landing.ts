import type { CrowPose } from './crow'

/** When each part of the scene starts, in milliseconds. */
export const landingTimes = { brake: 1300, land: 2150, speak: 2900 }

/** The crow stays in the middle of the drawing the whole time. */
const middle = 53
const flightHeight = 49
/** From the ground to the middle of the body when it stands. */
const standingHeight = 19
const landingLean = 15

const clamp = (value: number): number => Math.min(1, Math.max(0, value))
const mix = (from: number, to: number, amount: number): number => from + (to - from) * amount
const smooth = (value: number): number => clamp(value) ** 2 * (3 - 2 * clamp(value))

/** Always the same number for the same seed, so every landing looks alike. */
const scatter = (seed: number): number => {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453

  return value - Math.floor(value)
}

/** The crow at a moment: it flies, leans back beating fast, hits the ground and settles. */
export const getLandingPose = (time: number, ground: number): CrowPose => {
  const { brake, land } = landingTimes
  const beatMs = 820
  const fastBeatMs = 270
  const pose = { x: middle, ground, isBeakOpen: false, isBlinking: false }

  if (time < land) {
    const braking = clamp((time - brake) / (land - brake))
    const beat = Math.min(time, brake) / beatMs + Math.max(0, time - brake) / fastBeatMs
    const bob = Math.cos(beat * Math.PI * 2 + 0.5) * mix(1.6, 0.6, braking)
    const flare = Math.sin(clamp(braking / 0.6) * Math.PI) * 4
    const fall = clamp((braking - 0.4) / 0.6) ** 2.2

    return {
      ...pose,
      y: mix(flightHeight, ground - standingHeight, fall) - flare + bob * (1 - fall),
      lean: mix(0, 46, smooth(braking / 0.45)) - 18 * fall,
      beat,
      fold: 0,
      legs: braking > 0.3 ? 'reaching' : 'trailing',
    }
  }

  const since = time - land
  /* Down with the weight, a little too far up, and then still. */
  const crouch = 7 * Math.exp(-since / 150) * Math.cos(since / 95)

  return {
    ...pose,
    y: ground - standingHeight + crouch,
    lean: landingLean + 13 * Math.exp(-since / 130),
    beat: 0.04 + clamp(since / 330) * 0.24,
    fold: since < 170 ? 0 : since < 330 ? 0.55 : 1,
    legs: 'standing',
    isBlinking: since > 480 && since < 590,
  }
}

/** A dot of the scene, in the units of the drawing and with its size from 0 to 1. */
type Speck = { x: number; y: number; size: number }

const rocks = Array.from({ length: 14 }, (_, index) => {
  const side = index % 2 === 0 ? -1 : 1

  return {
    start: middle + side * mix(5, 24, scatter(index)),
    speed: side * mix(26, 92, scatter(index + 40)),
    jump: mix(50, 108, scatter(index + 80)),
    size: index % 3 === 0 ? 1 : 0.66,
  }
})
const gravity = 290

/** Little stones that lie on the ground until the crow comes down among them. */
const getRock = ({ start, speed, jump, size }: (typeof rocks)[number], since: number): Speck => {
  const seconds = Math.max(0, since) / 1000
  const first = (2 * jump) / gravity
  const second = first * 0.4
  const inFirst = Math.min(seconds, first)
  const inSecond = Math.min(Math.max(0, seconds - first), second)
  const toHeight = (moment: number, force: number): number =>
    force * moment - (gravity * moment * moment) / 2

  return {
    x: start + speed * inFirst + speed * 0.55 * inSecond,
    y: Math.max(0, seconds < first ? toHeight(inFirst, jump) : toHeight(inSecond, jump * 0.4)),
    size,
  }
}

const puffs = Array.from({ length: 64 }, (_, index) => {
  const side = index % 2 === 0 ? -1 : 1
  /* A few are blown away by the wings before it lands. */
  const isEarly = index < 12

  return {
    start: middle + side * mix(2, isEarly ? 16 : 9, scatter(index + 120)),
    reach: side * mix(isEarly ? 8 : 12, isEarly ? 22 : 58, scatter(index + 160)),
    rise: mix(1, isEarly ? 5 : 20, scatter(index + 200) ** 1.6),
    delay: isEarly ? -340 + scatter(index + 240) * 260 : scatter(index + 240) * 60,
    life: mix(420, 1000, scatter(index + 280)),
  }
})

/** Everything that the landing throws to the sides, with heights above the ground. */
export const getLandingDebris = (time: number): readonly Speck[] => {
  const since = time - landingTimes.land
  const dust = puffs.flatMap(({ start, reach, rise, delay, life }) => {
    const age = (since - delay) / life

    if (age <= 0 || age >= 1) {
      return []
    }

    const spread = 1 - Math.exp(-4.5 * age)

    return [{ x: start + reach * spread, y: rise * spread, size: (1 - age) ** 0.8 }]
  })

  return [...rocks.map((rock) => getRock(rock, since)), ...dust]
}

/** The line of the ground: how much each place of it shows and how far the shock lifts it. */
export const getLandingGround = (
  time: number,
  x: number,
  height: number,
): { size: number; lift: number } => {
  const distance = Math.abs(x - middle)
  const since = time - landingTimes.land
  const isShaded = distance < mix(5, 15, 1 - height)
  const isMarked = scatter(Math.round(x * 3) + 400) < 0.72 * (1 - distance / 92)
  const wave = since > 0 && since < 520 && Math.abs(distance - since * 0.16) < 5

  return {
    size: isShaded ? mix(0.85, 0.3, height) : isMarked ? 0.36 : 0,
    lift: wave ? 1 : 0,
  }
}

/** The ground comes up from below while the crow comes down, from 1 for away to 0 for there. */
export const getGroundDistance = (time: number): number =>
  1 - smooth((time - landingTimes.brake + 200) / 620)

/** The whole screen jumps when it lands, in dots. */
export const getShake = (time: number): number => {
  const since = time - landingTimes.land

  return since >= 0 && since < 70 ? 1 : since >= 70 && since < 140 ? -1 : 0
}
