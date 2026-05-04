import type { ReactNode } from "react"

export const metadata = {
  title: "Serenity Lumina Automation",
  description: "Daily maintenance automation for Serenity Lumina.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
