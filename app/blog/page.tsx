import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <div className="max-w-3xl mx-auto px-4 py-20">
        <Link
          href="/"
          className="text-sm mb-12 inline-flex items-center gap-2 transition-colors"
          style={{ color: "#6b7280" }}
        >
          ← Back to Posture Coach
        </Link>

        <h1 className="text-4xl font-bold tracking-tight mb-4 mt-6">Blog</h1>
        <p className="mb-12" style={{ color: "#6b7280" }}>
          Builder notes from making Posture Coach in one night.
        </p>

        <Card
          className="border transition-all hover:border-current"
          style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
        >
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {["webdev", "typescript", "productivity"].map((tag) => (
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
            <h2 className="text-xl font-bold mb-2">
              I Built a Real-Time Posture Coach That Runs Entirely in Your Browser
            </h2>
            <p className="text-sm mb-6" style={{ color: "#9ca3af" }}>
              How I used MediaPipe pose estimation + Next.js to build a posture tracker that never
              sends your camera feed anywhere — and shipped it in one night.
            </p>
            <div className="flex items-center justify-between">
              <p className="text-xs" style={{ color: "#6b7280" }}>
                March 8, 2026 · 5 min read
              </p>
              <Link
                href="/blog/posture-coach"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
                style={{ color: "#6c63ff" }}
              >
                Read post <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
