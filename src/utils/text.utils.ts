export const fillTemplate = (template: string, values: Record<string, string | number>): string => {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    const value = values[key]

    return value === undefined ? placeholder : String(value)
  })
}
