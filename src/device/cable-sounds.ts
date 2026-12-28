import type { PlugSound } from './plug-sound'

export const cableSound: { unplug: PlugSound; plug: PlugSound } = {
  unplug: {
    seconds: 0.2,
    volume: 2.1,
    slides: [{ from: 0.012, to: 0.055, level: 0.13, low: 1200, high: 4500 }],
    hits: [
      { at: 0, seconds: 0.0011, level: 1, low: 1500, high: 5500 },
      { at: 0.0025, seconds: 0.002, level: 0.4, low: 1200, high: 6000 },
      { at: 0.052, seconds: 0.0014, level: 0.45, low: 1300, high: 4800 },
    ],
  },
  plug: {
    seconds: 0.24,
    volume: 1.7,
    slides: [{ from: 0, to: 0.058, level: 0.16, low: 1200, high: 4500 }],
    hits: [
      { at: 0.055, seconds: 0.0014, level: 0.5, low: 1300, high: 4800 },
      { at: 0.072, seconds: 0.0012, level: 1, low: 1400, high: 5500 },
      { at: 0.073, seconds: 0.004, level: 0.5, low: 500, high: 3000 },
    ],
  },
}
