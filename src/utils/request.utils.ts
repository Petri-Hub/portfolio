type CacheEntry<Value> = {
  value: Promise<Value>
  expiresAt: number
}

const cacheDurationMs = 60 * 60 * 1000

export const createCachedRequest = <Args extends readonly string[], Value>(
  request: (...args: Args) => Promise<Value>,
): ((...args: Args) => Promise<Value>) => {
  const entries = new Map<string, CacheEntry<Value>>()

  return (...args) => {
    const key = args.join('\n')
    const cached = entries.get(key)

    if (cached && cached.expiresAt > Date.now()) {
      return cached.value
    }

    const value = request(...args)

    entries.set(key, { value, expiresAt: Date.now() + cacheDurationMs })
    value.catch(() => entries.delete(key))

    return value
  }
}
