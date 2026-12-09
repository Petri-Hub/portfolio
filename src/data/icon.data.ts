import type { IconId } from '@/types/desktop.types'

export const logoMarkPath =
  'M5 11C5 8.2 7.2 6 10 6H95.5C98 6 100 8 100 10.5V15.5C100 18 98 20 95.5 20H29C23.5 20 19 24.5 19 30V34H38C40.8 34 43 36.2 43 39V43C43 45.8 40.8 48 38 48H29C23.5 48 19 52.5 19 58V77C19 79.2 17.2 81 15 81H9C6.8 81 5 79.2 5 77Z M61 34H95C97.8 34 100 36.2 100 39V77C100 79.2 98.2 81 96 81H38C35.8 81 34 79.2 34 77V71C34 68.8 35.8 67 38 67H43C50.2 67 56 61.2 56 54V39C56 36.2 58.2 34 61 34Z M70 67V55C70 50.9 73.4 47 77.5 47C81.6 47 85 50.9 85 55V67Z'

type SvgElement =
  | { tag: 'path'; d: string }
  | { tag: 'rect'; x: number; y: number; width: number; height: number; rx?: number; ry?: number }
  | { tag: 'circle'; cx: number; cy: number; r: number }
  | { tag: 'line'; x1: number; y1: number; x2: number; y2: number }
  | { tag: 'ellipse'; cx: number; cy: number; rx: number; ry: number }

export const iconElements: Record<IconId, readonly SvgElement[]> = {
  readme: [
    {
      tag: 'path',
      d: 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z',
    },
    { tag: 'path', d: 'M14 2v5a1 1 0 0 0 1 1h5' },
    { tag: 'path', d: 'M10 9H8' },
    { tag: 'path', d: 'M16 13H8' },
    { tag: 'path', d: 'M16 17H8' },
  ],
  resume: [
    {
      tag: 'path',
      d: 'M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z',
    },
    { tag: 'path', d: 'M14 2v5a1 1 0 0 0 1 1h5' },
    { tag: 'path', d: 'M16 22a4 4 0 0 0-8 0' },
    { tag: 'circle', cx: 12, cy: 15, r: 3 },
  ],
  work: [
    { tag: 'path', d: 'M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16' },
    { tag: 'rect', x: 2, y: 6, width: 20, height: 14, rx: 2 },
  ],
  folder: [
    {
      tag: 'path',
      d: 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z',
    },
  ],
  cap: [
    {
      tag: 'path',
      d: 'M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z',
    },
    { tag: 'path', d: 'M22 10v6' },
    { tag: 'path', d: 'M6 12.5V16a6 3 0 0 0 12 0v-3.5' },
  ],
  star: [
    {
      tag: 'path',
      d: 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
    },
  ],
  apps: [
    { tag: 'rect', x: 3, y: 3, width: 7, height: 7, rx: 1 },
    { tag: 'rect', x: 14, y: 3, width: 7, height: 7, rx: 1 },
    { tag: 'rect', x: 14, y: 14, width: 7, height: 7, rx: 1 },
    { tag: 'rect', x: 3, y: 14, width: 7, height: 7, rx: 1 },
  ],
  mail: [
    { tag: 'path', d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' },
    { tag: 'rect', x: 2, y: 4, width: 20, height: 16, rx: 2 },
  ],
  activity: [
    {
      tag: 'path',
      d: 'M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2',
    },
  ],
  server: [
    { tag: 'rect', x: 2, y: 2, width: 20, height: 8, rx: 2, ry: 2 },
    { tag: 'rect', x: 2, y: 14, width: 20, height: 8, rx: 2, ry: 2 },
    { tag: 'line', x1: 6, y1: 6, x2: 6.01, y2: 6 },
    { tag: 'line', x1: 6, y1: 18, x2: 6.01, y2: 18 },
  ],
  bot: [
    { tag: 'path', d: 'M12 8V4H8' },
    { tag: 'rect', x: 4, y: 8, width: 16, height: 12, rx: 2 },
    { tag: 'path', d: 'M2 14h2' },
    { tag: 'path', d: 'M20 14h2' },
    { tag: 'path', d: 'M15 13v2' },
    { tag: 'path', d: 'M9 13v2' },
  ],
  pen: [
    { tag: 'path', d: 'M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4' },
    { tag: 'path', d: 'M2 6h4' },
    { tag: 'path', d: 'M2 10h4' },
    { tag: 'path', d: 'M2 14h4' },
    { tag: 'path', d: 'M2 18h4' },
    {
      tag: 'path',
      d: 'M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z',
    },
  ],
  term: [
    { tag: 'path', d: 'm7 11 2-2-2-2' },
    { tag: 'path', d: 'M11 13h4' },
    { tag: 'rect', x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2 },
  ],
  trash: [
    { tag: 'path', d: 'M10 11v6' },
    { tag: 'path', d: 'M14 11v6' },
    { tag: 'path', d: 'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' },
    { tag: 'path', d: 'M3 6h18' },
    { tag: 'path', d: 'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' },
  ],
  info: [
    { tag: 'circle', cx: 12, cy: 12, r: 10 },
    { tag: 'path', d: 'M12 16v-4' },
    { tag: 'path', d: 'M12 8h.01' },
  ],
  search: [
    { tag: 'path', d: 'm21 21-4.34-4.34' },
    { tag: 'circle', cx: 11, cy: 11, r: 8 },
  ],
  sun: [
    { tag: 'circle', cx: 12, cy: 12, r: 4 },
    { tag: 'path', d: 'M12 2v2' },
    { tag: 'path', d: 'M12 20v2' },
    { tag: 'path', d: 'm4.93 4.93 1.41 1.41' },
    { tag: 'path', d: 'm17.66 17.66 1.41 1.41' },
    { tag: 'path', d: 'M2 12h2' },
    { tag: 'path', d: 'M20 12h2' },
    { tag: 'path', d: 'm6.34 17.66-1.41 1.41' },
    { tag: 'path', d: 'm19.07 4.93-1.41 1.41' },
  ],
  moon: [
    {
      tag: 'path',
      d: 'M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401',
    },
  ],
  x: [
    { tag: 'path', d: 'M18 6 6 18' },
    { tag: 'path', d: 'm6 6 12 12' },
  ],
  out: [
    { tag: 'path', d: 'M7 7h10v10' },
    { tag: 'path', d: 'M7 17 17 7' },
  ],
  copy: [
    { tag: 'rect', x: 8, y: 8, width: 14, height: 14, rx: 2, ry: 2 },
    { tag: 'path', d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' },
  ],
  back: [{ tag: 'path', d: 'm15 18-6-6 6-6' }],
  reload: [
    { tag: 'path', d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' },
    { tag: 'path', d: 'M21 3v5h-5' },
    { tag: 'path', d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' },
    { tag: 'path', d: 'M8 16H3v5' },
  ],
  rss: [
    { tag: 'path', d: 'M4 11a9 9 0 0 1 9 9' },
    { tag: 'path', d: 'M4 4a16 16 0 0 1 16 16' },
    { tag: 'circle', cx: 5, cy: 19, r: 1 },
  ],
  check: [{ tag: 'path', d: 'M20 6 9 17l-5-5' }],
  database: [
    { tag: 'ellipse', cx: 12, cy: 5, rx: 9, ry: 3 },
    { tag: 'path', d: 'M3 5V19A9 3 0 0 0 21 19V5' },
    { tag: 'path', d: 'M3 12A9 3 0 0 0 21 12' },
  ],
}
