# DESIGN.md — Posture Coach Camera

## 1. HERO

**Headline:** Sit Up. Your Webcam Is Watching.
**Subheadline:** Real-time posture coaching that runs entirely in your browser — no uploads, no subscriptions, just better posture.
**Primary CTA:** Start Posture Session

---

## 2. FEATURES

| Icon | Feature | Description |
|------|---------|-------------|
| `ShieldCheck` | **100% Private** | Pose detection runs locally in your browser — your camera feed never leaves your device. |
| `Bell` | **Slouch Alerts** | Get a gentle nudge the moment you start hunching — configurable sensitivity and snooze. |
| `Flame` | **Streak Tracking** | Build a daily good-posture streak and watch your score compound over the week. |
| `BarChart2` | **Daily Score** | A 0–100 posture score built from hourly snapshots — see exactly when you fall apart. |

---

## 3. VISUAL

- **Style:** Dark-first
- **Primary:** `#6C63FF` (electric violet — confidence, focus)
- **Accent:** `#00D4A1` (mint teal — health, calm)
- **Background:** `#0F0F14` (near-black)
- **Surface:** `#17171F` (card backgrounds)
- **Muted text:** `#6B7280`
- **Typography:** Inter / system-ui, tight tracking for scores and metrics

---

## 4. EMPTY STATE

When the camera hasn't been started yet:

- Large centered illustration: a silhouette at a desk, gently glowing with the violet primary
- Headline: **"Your coach is ready."**
- Subtext: *"Turn on your camera to start tracking. Nothing leaves this tab."*
- Big violet CTA button: **Start Posture Session**
- Three tiny trust badges below: 🔒 Local only · 🚫 No account · ⚡ Instant

---

## 5. DEMO DATA

Pre-populate the dashboard so it looks alive:

```json
{
  "currentScore": 84,
  "streak": 4,
  "todayAlerts": 3,
  "weeklyScores": [71, 78, 65, 82, 90, 84, 88],
  "weekDays": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  "hourlyBreakdown": [
    { "hour": "9am", "score": 92 },
    { "hour": "10am", "score": 88 },
    { "hour": "11am", "score": 75 },
    { "hour": "12pm", "score": 60 },
    { "hour": "1pm", "score": 55 },
    { "hour": "2pm", "score": 79 },
    { "hour": "3pm", "score": 84 }
  ],
  "recentAlerts": [
    { "time": "11:47 AM", "message": "Slouching detected — shoulders forward", "severity": "medium" },
    { "time": "12:32 PM", "message": "Head tilt — check your monitor height", "severity": "low" },
    { "time": "1:15 PM", "message": "Extended slouch (3+ min) — stand up!", "severity": "high" }
  ]
}
```

---

## 6. TONE

**Adjectives:** Focused · Calm · Sleek · Trustworthy · Motivating · Grounded

Like a Whoop band meets a productivity dashboard. Clinical enough to feel credible, warm enough to feel like a coach — not a surveillance tool.
