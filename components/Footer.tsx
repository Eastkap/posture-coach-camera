import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--background)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Brand */}
          <div>
            <div className="text-xl font-bold mb-2" style={{ color: "#6c63ff" }}>
              Posture Coach
            </div>
            <p className="text-sm" style={{ color: "#6b7280" }}>
              Sit straighter. Feel better. No subscriptions.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#6b7280" }}>
                Product
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="#app-section" className="text-sm transition-colors hover:text-white" style={{ color: "#9ca3af" }}>
                    Try it now
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-sm transition-colors hover:text-white" style={{ color: "#9ca3af" }}>
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#6b7280" }}>
                Open Source
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/Eastkap/posture-coach-camera"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: "#9ca3af" }}
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="my-8" style={{ backgroundColor: "var(--border)" }} />

        <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs" style={{ color: "#6b7280" }}>
          <p>© 2026 Posture Coach. Made with love by Jacobo.</p>
          <p>Built with Next.js · Tailwind · shadcn/ui · MediaPipe</p>
        </div>
      </div>
    </footer>
  );
}
