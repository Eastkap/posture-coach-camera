import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Posture Coach — Real-Time Posture Tracking in Your Browser",
  description:
    "Your webcam watches your posture all day. Slouch alerts, streak tracking, and a daily posture score — 100% private, runs in your browser.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
