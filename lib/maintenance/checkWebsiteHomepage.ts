export type WebsiteCheckResult = {
  url: string
  ok: boolean
  status: number | null
  responseTimeMs: number
  error?: string
}

function getWebsiteUrl() {
  const url = process.env.SERENITY_WEBSITE_URL

  if (!url) {
    throw new Error("SERENITY_WEBSITE_URL is missing")
  }

  const parsedUrl = new URL(url)

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new Error("SERENITY_WEBSITE_URL must be an HTTP or HTTPS URL")
  }

  return parsedUrl.toString()
}

export async function checkWebsiteHomepage(): Promise<WebsiteCheckResult> {
  const url = getWebsiteUrl()
  const start = Date.now()

  try {
    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        "User-Agent": "Serenity-Lumina-Daily-Maintenance/1.0",
      },
      signal: AbortSignal.timeout(10_000),
    })

    return {
      url,
      ok: response.ok,
      status: response.status,
      responseTimeMs: Date.now() - start,
    }
  } catch (error) {
    return {
      url,
      ok: false,
      status: null,
      responseTimeMs: Date.now() - start,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
