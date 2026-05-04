import { NextRequest, NextResponse } from "next/server"

import { checkWebsiteHomepage } from "../../../../lib/maintenance/checkWebsiteHomepage"
import { generateDailySuggestion } from "../../../../lib/maintenance/generateDailySuggestion"
import { sendTelegramMessage } from "../../../../lib/notify/sendTelegramMessage"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

function isAuthorized(req: NextRequest) {
  const configuredSecret = process.env.CRON_SECRET
  const querySecret = req.nextUrl.searchParams.get("secret")
  const authHeader = req.headers.get("authorization")

  return (
    Boolean(configuredSecret) &&
    (querySecret === configuredSecret ||
      authHeader === `Bearer ${configuredSecret}`)
  )
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      {
        status: 401,
      },
    )
  }

  try {
    const website = await checkWebsiteHomepage()
    const suggestion = generateDailySuggestion(website)

    const dateText = new Date().toLocaleString("en-HK", {
      timeZone: "Asia/Hong_Kong",
    })

    const report = `
<b>Serenity Lumina Daily Report</b>

<b>Date:</b>
${escapeHtml(dateText)}

<b>Website Homepage:</b>
- URL: ${escapeHtml(website.url)}
- Status: ${website.ok ? "OK" : "FAILED"}
- HTTP Status: ${website.status ?? "N/A"}
- Response Time: ${website.responseTimeMs}ms
${website.error ? `- Error: ${escapeHtml(website.error)}` : ""}

<b>Improvement Task:</b>
- Title: ${escapeHtml(suggestion.improvementTask.title)}
- Reason: ${escapeHtml(suggestion.improvementTask.reason)}
- Suggested Action: ${escapeHtml(suggestion.improvementTask.suggestedAction)}

<b>Content Idea:</b>
- Title: ${escapeHtml(suggestion.contentIdea.title)}
- Type: ${escapeHtml(suggestion.contentIdea.type)}
- Description: ${escapeHtml(suggestion.contentIdea.description)}
- Tags: ${escapeHtml(suggestion.contentIdea.tags.join(", "))}
`.trim()

    await sendTelegramMessage(report)

    return NextResponse.json({
      success: true,
      website,
      suggestion,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error ? error.message : "Daily maintenance failed",
      },
      {
        status: 500,
      },
    )
  }
}
