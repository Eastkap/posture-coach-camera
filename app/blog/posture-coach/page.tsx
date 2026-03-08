import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "I Built a Real-Time Posture Coach That Runs Entirely in Your Browser",
  description:
    "How I used MediaPipe pose estimation + Next.js to build a posture tracker that never sends your camera feed anywhere — and shipped it in one night.",
};

export default function PostureCoachBlog() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Link
          href="/blog"
          className="text-sm mb-12 inline-flex items-center gap-2"
          style={{ color: "#6b7280" }}
        >
          ← All posts
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 mb-6">
          {["webdev", "typescript", "productivity", "javascript"].map((tag) => (
            <Badge
              key={tag}
              className="text-xs"
              style={{
                backgroundColor: "rgba(108,99,255,0.12)",
                color: "#a78bfa",
                border: "1px solid rgba(108,99,255,0.25)",
              }}
            >
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4">
          I Built a Real-Time Posture Coach That Runs Entirely in Your Browser
        </h1>

        <p className="text-sm mb-10" style={{ color: "#6b7280" }}>
          Jacobo · March 8, 2026 · 5 min read
        </p>

        <Separator style={{ backgroundColor: "var(--border)" }} className="mb-10" />

        {/* Article content */}
        <article className="prose-custom space-y-6 leading-relaxed" style={{ color: "#d1d5db", lineHeight: 1.8 }}>
          <p>
            Three weeks of remote work. Two monitors. One increasingly angry lower back.
          </p>
          <p>
            I started Googling posture apps and immediately hit the same wall every time: they want
            you to install something, create an account, or — worst of all — upload your webcam feed
            to their servers. I don&apos;t want my camera data on someone else&apos;s machine. I
            don&apos;t want a subscription for what is, fundamentally, a &quot;sit up straight&quot;
            reminder.
          </p>
          <p>So I built my own. In one night.</p>

          <h2 className="text-xl font-bold mt-10 mb-4" style={{ color: "#f8f8f8" }}>
            The Core Insight
          </h2>
          <p>
            Most posture tracking products are solving the wrong problem. They&apos;re asking:{" "}
            <em>How do we analyze your posture?</em> I asked:{" "}
            <em>How do we do it without ever touching your camera data?</em>
          </p>
          <p>
            The answer was already in the browser. Google&apos;s MediaPipe Pose library runs a full
            33-point body landmark model entirely client-side, in WebAssembly. No server. No data
            egress. You can get shoulder coordinates, head angle, and spine curvature from a live
            webcam feed in real time — all inside a <code className="text-sm px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(108,99,255,0.15)", color: "#c4b5fd" }}>&lt;canvas&gt;</code> element.
          </p>
          <p>
            Once I realized the hard part was solved, the rest was just building a good product
            around it.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4" style={{ color: "#f8f8f8" }}>
            What It Actually Does
          </h2>
          <p>
            Posture Coach uses MediaPipe&apos;s pose estimation to track a handful of key landmarks
            every second while you work:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Shoulder symmetry (are they leveled, or is one hunching forward?)</li>
            <li>Head-to-shoulder offset (how far is your head drifting forward?)</li>
            <li>Ear-to-shoulder vertical alignment</li>
          </ul>
          <p>
            From those three signals, it computes a 0–100 posture score every minute, fires a
            browser alert if you&apos;ve been slouching for 3+ consecutive minutes, and builds a
            daily timeline so you can see exactly when your back gives up (spoiler: post-lunch,
            every time).
          </p>
          <p>
            The streak mechanic turned out to be the killer feature. Once you&apos;ve got a 4-day
            streak, you really don&apos;t want to blow it by slouching at 1pm.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4" style={{ color: "#f8f8f8" }}>
            Key Technical Decisions
          </h2>
          <p>
            <strong style={{ color: "#f8f8f8" }}>MediaPipe via CDN, not npm.</strong> The npm
            package for MediaPipe Pose is 40MB and has quirky build behavior with Next.js&apos;s
            bundler. I load it via script tag from the Google CDN in{" "}
            <code className="text-sm px-1 py-0.5 rounded" style={{ backgroundColor: "rgba(108,99,255,0.15)", color: "#c4b5fd" }}>useEffect</code>,
            then initialize the pose model lazily when the user clicks &quot;Start.&quot; Keeps the
            bundle lean and avoids SSR nightmares.
          </p>
          <pre
            className="rounded-xl p-4 text-sm overflow-x-auto my-6"
            style={{ backgroundColor: "#0d0d16", border: "1px solid var(--border)", color: "#d1d5db" }}
          >
            <code>{`useEffect(() => {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js';
  script.onload = () => initPoseModel();
  document.head.appendChild(script);
}, []);`}</code>
          </pre>
          <p>
            <strong style={{ color: "#f8f8f8" }}>Score smoothing with a rolling average.</strong>{" "}
            Raw pose landmarks are jittery — a single frame where you turn your head to sneeze
            shouldn&apos;t tank your score. I keep a 30-frame rolling buffer and only compute the
            official minute-score from the smoothed average. Feels way more fair.
          </p>
          <p>
            <strong style={{ color: "#f8f8f8" }}>localStorage for everything.</strong> No backend,
            no auth, no database. Session data, streak count, historical scores — all in
            localStorage. The app is stateless from a server perspective. This also means the demo
            data is pre-seeded on first load, so new users see a live-looking dashboard instead of
            an empty screen.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4" style={{ color: "#f8f8f8" }}>
            What Surprised Me
          </h2>
          <p>
            How good the MediaPipe model is at a distance. I expected it to need you centered and
            close to the camera — it works fine at normal desk distance, even with bad lighting. The
            33 landmark points are stable enough to build reliable heuristics on.
          </p>
          <p>
            Also: the notification timing matters a lot. Too aggressive and it&apos;s annoying. Too
            passive and it&apos;s useless. 3 minutes of continuous bad posture before alerting felt
            right — it&apos;s long enough that you know it&apos;s real, short enough that you
            haven&apos;t already done damage.
          </p>

          <h2 className="text-xl font-bold mt-10 mb-4" style={{ color: "#f8f8f8" }}>
            What I&apos;d Do Next
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong style={{ color: "#f8f8f8" }}>Calibration session.</strong> Let users do a
              30-second &quot;good posture&quot; recording that sets their personal baseline. Right
              now I&apos;m using hardcoded thresholds.
            </li>
            <li>
              <strong style={{ color: "#f8f8f8" }}>Hourly reports.</strong> Push a notification at
              the end of each hour with your score for that block.
            </li>
            <li>
              <strong style={{ color: "#f8f8f8" }}>Export.</strong> A weekly PDF with your scores,
              trend line, and worst hours — something you could actually show a physio.
            </li>
            <li>
              <strong style={{ color: "#f8f8f8" }}>Sound cues.</strong> Optional gentle audio when
              you start slouching — some people respond to audio more than visual alerts.
            </li>
          </ul>

          <Separator style={{ backgroundColor: "var(--border)" }} className="my-10" />

          <div
            className="rounded-xl p-6"
            style={{ backgroundColor: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)" }}
          >
            <p className="text-base font-semibold mb-2" style={{ color: "#f8f8f8" }}>
              Try Posture Coach
            </p>
            <p className="text-sm mb-4" style={{ color: "#9ca3af" }}>
              The whole thing runs in your browser. No account, no install, no camera data going
              anywhere.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              style={{ backgroundColor: "#6c63ff", color: "#fff" }}
            >
              👉 Try Posture Coach →
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
