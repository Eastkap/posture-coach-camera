import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ShieldCheck, Bell, Flame, BarChart2 } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Private",
    description:
      "Pose detection runs locally in your browser using MediaPipe — your camera feed never leaves your device.",
    color: "#00d4a1",
  },
  {
    icon: Bell,
    title: "Slouch Alerts",
    description:
      "Get a gentle nudge the moment you start hunching — configurable sensitivity so it never gets annoying.",
    color: "#6c63ff",
  },
  {
    icon: Flame,
    title: "Streak Tracking",
    description:
      "Build a daily good-posture streak and watch your score compound over the week. Don't break the chain.",
    color: "#f97316",
  },
  {
    icon: BarChart2,
    title: "Daily Score",
    description:
      "A 0–100 posture score built from hourly snapshots — see exactly when your back gives up (spoiler: lunch).",
    color: "#ec4899",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="py-20" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-6xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Built for people who sit too long
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#6b7280" }}>
            No app. No wearable. Just your browser and your webcam.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(({ icon: Icon, title, description, color }) => (
            <Card
              key={title}
              className="border transition-all hover:scale-[1.02]"
              style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
            >
              <CardHeader className="pb-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${color}18`, border: `1px solid ${color}40` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <h3 className="text-base font-semibold">{title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
