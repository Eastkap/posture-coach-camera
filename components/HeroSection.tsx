"use client";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Zap, User } from "lucide-react";

export default function HeroSection() {
  const scrollToApp = () => {
    document.getElementById("app-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(108,99,255,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
          style={{ backgroundColor: "rgba(108,99,255,0.15)", color: "#6c63ff", border: "1px solid rgba(108,99,255,0.3)" }}>
          <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
          Live in your browser — no install required
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
          Sit up straight.
          <br />
          <span style={{ color: "#6c63ff" }}>Your webcam is watching.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-10" style={{ color: "#9ca3af" }}>
          Real-time posture coaching that runs entirely in your browser — no uploads,
          no subscriptions, just better posture.
        </p>

        {/* CTA */}
        <Button
          size="lg"
          onClick={scrollToApp}
          className="text-lg px-8 py-6 font-semibold shadow-lg transition-all hover:scale-105"
          style={{ backgroundColor: "#6c63ff", color: "#fff" }}
        >
          Start Posture Session
        </Button>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          {[
            { icon: <ShieldCheck className="w-4 h-4" />, label: "100% local — zero uploads" },
            { icon: <User className="w-4 h-4" />, label: "No account needed" },
            { icon: <Zap className="w-4 h-4" />, label: "Instant — works in any browser" },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-sm" style={{ color: "#6b7280" }}>
              <span style={{ color: "#00d4a1" }}>{icon}</span>
              {label}
            </div>
          ))}
        </div>

        {/* Hero visual — desk silhouette */}
        <div className="mt-20 relative inline-block">
          <div
            className="mx-auto rounded-2xl border overflow-hidden"
            style={{
              width: 720,
              maxWidth: "100%",
              height: 320,
              backgroundColor: "var(--card)",
              borderColor: "var(--border)",
              background: "linear-gradient(135deg, #17171f 0%, #1a1a2e 100%)",
            }}
          >
            {/* Simulated camera UI */}
            <div className="w-full h-full flex items-center justify-center relative">
              <div className="text-center">
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: "rgba(108,99,255,0.15)", border: "2px solid rgba(108,99,255,0.4)" }}
                >
                  <User className="w-12 h-12" style={{ color: "#6c63ff" }} />
                </div>
                <p className="text-sm font-medium" style={{ color: "#9ca3af" }}>Camera preview</p>
                <p className="text-xs mt-1" style={{ color: "#6b7280" }}>Click "Start Posture Session" to begin</p>
              </div>

              {/* Score overlay */}
              <div
                className="absolute top-4 right-4 rounded-xl px-4 py-2 text-center"
                style={{ backgroundColor: "rgba(0,212,161,0.1)", border: "1px solid rgba(0,212,161,0.3)" }}
              >
                <div className="text-2xl font-bold" style={{ color: "#00d4a1" }}>84</div>
                <div className="text-xs" style={{ color: "#6b7280" }}>Score</div>
              </div>

              {/* Alert overlay */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg px-4 py-2 text-sm font-medium"
                style={{ backgroundColor: "rgba(108,99,255,0.2)", border: "1px solid rgba(108,99,255,0.4)", color: "#c4b5fd" }}
              >
                ✓ Great posture — keep it up!
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
