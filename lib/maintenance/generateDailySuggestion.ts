import type { WebsiteCheckResult } from "./checkWebsiteHomepage"

type DailySuggestion = {
  improvementTask: {
    title: string
    reason: string
    suggestedAction: string
  }
  contentIdea: {
    title: string
    type: string
    description: string
    tags: string[]
  }
}

const healthyWebsiteTasks = [
  {
    title: "Improve homepage headline clarity",
    reason:
      "The homepage is online, so today can focus on improving first impression and conversion.",
    suggestedAction:
      "Review the homepage headline and make sure it clearly explains Serenity Lumina in one calm, emotional sentence.",
  },
  {
    title: "Review App Store support flow",
    reason:
      "A healthy website is a good time to improve user trust and support readiness.",
    suggestedAction:
      "Check that users can easily find support, privacy policy, and contact information from the website.",
  },
  {
    title: "Improve mobile homepage spacing",
    reason: "Most app users will visit the website from mobile devices.",
    suggestedAction:
      "Open the homepage on mobile and check hero section spacing, button size, and readability.",
  },
  {
    title: "Prepare one small website copy improvement",
    reason:
      "Small copy changes can make the app feel more premium and calming.",
    suggestedAction:
      "Rewrite one section of the homepage using a softer, more premium meditation app tone.",
  },
  {
    title: "Review the main call-to-action",
    reason:
      "A clear call-to-action can help visitors understand what to do next.",
    suggestedAction:
      "Check if the homepage button text is clear, calming, and useful, such as Explore Serenity Lumina or Start Your Calm Moment.",
  },
]

const failedWebsiteTasks = [
  {
    title: "Fix homepage availability issue",
    reason:
      "The homepage health check failed, so reliability should be the top priority.",
    suggestedAction:
      "Check domain settings, Vercel deployment status, latest build logs, and homepage route errors.",
  },
  {
    title: "Check production deployment",
    reason:
      "Users and App Store reviewers may not be able to access the website if the homepage is down.",
    suggestedAction:
      "Open the production URL manually, review deployment logs, and redeploy if needed.",
  },
]

const contentIdeas = [
  {
    title: "Soft Moon Reset",
    type: "Beginner Meditation",
    description:
      "A gentle 5-minute meditation for users who want to relax before sleep.",
    tags: ["sleep", "beginner", "calm", "moon"],
  },
  {
    title: "Cosmic Morning Breath",
    type: "Breathing Exercise",
    description:
      "A short breathing exercise to help users start the day with a calm routine.",
    tags: ["morning", "breathing", "focus", "cosmic"],
  },
  {
    title: "Deep Space Rain",
    type: "Sleep Sound",
    description:
      "A peaceful ambient rain sound concept with soft cosmic background texture.",
    tags: ["sleep", "rain", "ambient", "space"],
  },
  {
    title: "Starlight Body Scan",
    type: "Guided Meditation",
    description:
      "A calming body scan meditation with a gentle starlight visual theme.",
    tags: ["body-scan", "relax", "starlight", "calm"],
  },
  {
    title: "Lunar Ocean Drift",
    type: "Sleep Story",
    description:
      "A peaceful short sleep story about floating across a quiet moonlit ocean.",
    tags: ["sleep-story", "ocean", "moon", "peaceful"],
  },
  {
    title: "Quiet Nebula Pause",
    type: "Mini Meditation",
    description:
      "A short 3-minute pause for users who want a quick calm moment during the day.",
    tags: ["mini", "calm", "pause", "cosmic"],
  },
  {
    title: "Warm Night Wind",
    type: "Sleep Sound",
    description:
      "A soft wind ambience designed for a peaceful bedtime atmosphere.",
    tags: ["sleep", "wind", "ambient", "night"],
  },
]

function pickByDay<T>(items: T[]) {
  const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24))
  return items[dayIndex % items.length]
}

export function generateDailySuggestion(
  website: WebsiteCheckResult,
): DailySuggestion {
  const task = website.ok
    ? pickByDay(healthyWebsiteTasks)
    : pickByDay(failedWebsiteTasks)

  const contentIdea = pickByDay(contentIdeas)

  return {
    improvementTask: task,
    contentIdea,
  }
}
