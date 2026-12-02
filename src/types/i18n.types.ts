type ErrorStrings = {
  title: string
  heading: string
  description: string
  back: string
}

export type Strings = {
  site: {
    name: string
    language: string
  }
  home: {
    title: string
    description: string
    heading: string
    paragraphs: [string, ...string[]]
    links: string
  }
  errors: Record<404, ErrorStrings>
}
