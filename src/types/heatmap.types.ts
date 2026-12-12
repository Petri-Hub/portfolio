export type HeatLevel = 0 | 1 | 2 | 3 | 4

export type HeatEntry = {
  date: string
  level: HeatLevel
  title: string
}

export type HeatCell = HeatEntry & {
  isToday: boolean
  isFuture: boolean
}

export type Heatmap = {
  columns: number
  offset: number
  cells: readonly HeatCell[]
  months: readonly string[]
  todayColumn: number
}
