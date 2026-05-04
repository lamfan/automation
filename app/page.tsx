export default function HomePage() {
    return (
      <main style={{ padding: 24, fontFamily: "sans-serif" }}>
        <h1>Serenity Lumina Automation</h1>
        <p>Daily maintenance automation is running.</p>
        <p>Test endpoint:</p>
        <code>/api/cron/daily-maintenance?secret=YOUR_CRON_SECRET</code>
      </main>
    )
  }