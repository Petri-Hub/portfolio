import type { APIRoute } from 'astro'
import { getLabStatus } from '@/services/gatus.service'

export const prerender = false

export const GET: APIRoute = async () => {
  try {
    const status = await getLabStatus()

    return Response.json(status, {
      headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Lab status is unavailable'

    return Response.json(
      { error: message },
      { status: 502, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}
