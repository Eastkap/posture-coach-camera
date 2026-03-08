# PLAN.md — Posture Coach Camera Implementation

## Stack
- Next.js 15 (App Router)
- Tailwind v4
- shadcn/ui
- TypeScript
- MediaPipe Pose (CDN, lazy-loaded)
- lucide-react icons
- Recharts (weekly bar chart)

---

## File Structure

```
app/
  layout.tsx          ← dark mode, Inter font, metadata
  page.tsx            ← landing page (hero + features + app section + footer)
  blog/
    page.tsx          ← blog index (single article card)
    [slug]/
      page.tsx        ← full article render (BLOG.md content as JSX)
components/
  HeroSection.tsx     ← full-width hero with CTA
  FeaturesGrid.tsx    ← 3-col card grid
  PostureApp.tsx      ← main interactive app section (camera + score + alerts)
  WeeklyChart.tsx     ← recharts bar chart for 7-day scores
  AlertList.tsx       ← recent alerts list
  EmptyState.tsx      ← no-camera-started state
  Footer.tsx
lib/
  demoData.ts         ← pre-seeded demo data from DESIGN.md
  postureUtils.ts     ← score calculation helpers
```

---

## Sections

### HERO SECTION (app/page.tsx)
- `py-32` full-width section
- Headline: "Sit Up. Your Webcam Is Watching." (`text-5xl font-bold tracking-tight`)
- Subheadline: one-sentence value prop
- CTA: shadcn `<Button size="lg">` → scrolls to `#app-section`
- Trust badges: "🔒 Local only · 🚫 No account · ⚡ Instant" (`text-sm text-muted-foreground`)
- Background: subtle radial gradient from `#6C63FF` at 10% opacity behind hero text

### FEATURES GRID (`py-20`)
- 3 columns on desktop, 1 on mobile
- shadcn `<Card>` with `<CardHeader>` + `<CardContent>`
- Icons from lucide-react: ShieldCheck, Bell, Flame, BarChart2
- Violet icon color, white title, muted description

### APP SECTION (`id="app-section"`, `py-20`)
Layout: 2-column on desktop (left: camera feed + score ring, right: dashboard)

**Left panel:**
- `<video>` element (hidden) + `<canvas>` (displayed, shows pose overlay)
- Score ring: SVG circle with stroke-dasharray for 0–100 score
- Start/Stop button (shadcn Button, full-width)
- Status badge: "Monitoring" (green) / "Paused" (muted)

**Right panel (tabs: Today / History):**
- Today tab: current score big number, streak badge, alert count, recent alerts list
- History tab: WeeklyChart (recharts BarChart), hourly breakdown

**Demo data pre-loaded from lib/demoData.ts:**
- currentScore: 84
- streak: 4
- todayAlerts: 3
- recentAlerts (3 entries)
- weeklyScores + weekDays
- hourlyBreakdown (7 entries)

### EMPTY STATE
- Shows when camera not started
- Centered: desk illustration SVG, "Your coach is ready." headline, CTA button

### BLOG SECTION (/blog)
- `/blog` → article index page, single card with title + description + "Read post →"
- `/blog/posture-coach` → full article page with article typography

### FOOTER
- Product name + tagline
- "Made by Jacobo with love"
- Links: /blog, GitHub

---

## MediaPipe Integration (PostureApp.tsx)

```typescript
// Load MediaPipe via script tag on component mount
// Initialize Pose model with:
//   modelComplexity: 1
//   smoothLandmarks: true
//   minDetectionConfidence: 0.5
// 
// Per-frame analysis:
//   landmarks[11] = left shoulder
//   landmarks[12] = right shoulder
//   landmarks[0] = nose
//   landmarks[23] = left hip
// 
// Score formula:
//   shoulderDiff = Math.abs(leftShoulder.y - rightShoulder.y)  → penalize asymmetry
//   headForward = nose.x - midShoulder.x  → penalize forward head
//   score = 100 - (shoulderDiff * 200) - (headForward * 150)
//   clamp(score, 0, 100)
//
// Rolling 30-frame buffer, update display every 30 frames
// Alert if score < 50 for 180+ consecutive frames (3 min at 1fps)
```

---

## Color Tokens (Tailwind custom in globals.css)

```css
:root {
  --primary: #6C63FF;
  --accent: #00D4A1;
  --background: #0F0F14;
  --surface: #17171F;
}
```

---

## Key UX Details

1. Camera permission prompt is deferred — user clicks "Start" first
2. Score ring animates smoothly (CSS transition on stroke-dashoffset)
3. Alert severity: high=red, medium=amber, low=blue/teal
4. Streak resets at midnight (localStorage date check)
5. First load → demo data visible immediately (not empty)
6. All state in React useState + useRef (no server state)

---

## Deployment
- Vercel (auto from repo)
- No env vars needed (MediaPipe is public CDN, no API keys)
