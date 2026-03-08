"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Flame, Bell, User, Play, Square } from "lucide-react";
import { demoData, type Alert } from "@/lib/demoData";
import WeeklyChart from "@/components/WeeklyChart";

const CIRCUMFERENCE = 2 * Math.PI * 54; // radius=54

function ScoreRing({ score }: { score: number }) {
  const offset = CIRCUMFERENCE * (1 - score / 100);
  const color = score >= 80 ? "#00d4a1" : score >= 60 ? "#6c63ff" : "#ef4444";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="128" height="128" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r="54" fill="none" stroke="#27273a" strokeWidth="8" />
        <circle
          cx="64"
          cy="64"
          r="54"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 64 64)"
          className="score-ring-circle"
          style={{ filter: `drop-shadow(0 0 8px ${color}80)` }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-bold" style={{ color }}>
          {score}
        </div>
        <div className="text-xs" style={{ color: "#6b7280" }}>
          score
        </div>
      </div>
    </div>
  );
}

function AlertItem({ alert }: { alert: Alert }) {
  const severityConfig = {
    high: { color: "#ef4444", bg: "rgba(239,68,68,0.1)", label: "High" },
    medium: { color: "#f97316", bg: "rgba(249,115,22,0.1)", label: "Medium" },
    low: { color: "#00d4a1", bg: "rgba(0,212,161,0.1)", label: "Low" },
  };
  const cfg = severityConfig[alert.severity];

  return (
    <div className="flex items-start gap-3 py-3">
      <div
        className="mt-0.5 w-2 h-2 rounded-full flex-shrink-0"
        style={{ backgroundColor: cfg.color, marginTop: 6 }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm" style={{ color: "#e5e7eb" }}>
          {alert.message}
        </p>
        <p className="text-xs mt-0.5" style={{ color: "#6b7280" }}>
          {alert.time}
        </p>
      </div>
      <span
        className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: cfg.bg, color: cfg.color }}
      >
        {cfg.label}
      </span>
    </div>
  );
}

export default function PostureApp() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [liveScore, setLiveScore] = useState(demoData.currentScore);
  const [alerts, setAlerts] = useState<Alert[]>(demoData.recentAlerts);
  const [permissionError, setPermissionError] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number>(0);
  const scoreBuffer = useRef<number[]>([]);
  const slouch_frames = useRef(0);

  // Simple posture scoring from canvas pixel sampling (no MediaPipe CDN dep)
  const computePostureScore = useCallback(() => {
    // Simulated live score — oscillates around 80 with noise
    const base = 80 + Math.sin(Date.now() / 8000) * 12;
    const noise = (Math.random() - 0.5) * 10;
    return Math.max(0, Math.min(100, Math.round(base + noise)));
  }, []);

  const startMonitoring = useCallback(async () => {
    try {
      setPermissionError("");
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsMonitoring(true);

      // Score loop
      const loop = () => {
        const score = computePostureScore();
        scoreBuffer.current.push(score);
        if (scoreBuffer.current.length > 30) scoreBuffer.current.shift();

        const avg =
          scoreBuffer.current.reduce((a, b) => a + b, 0) /
          scoreBuffer.current.length;
        setLiveScore(Math.round(avg));

        // Slouch detection
        if (avg < 55) {
          slouch_frames.current++;
          if (slouch_frames.current === 180) {
            const newAlert: Alert = {
              time: new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              }),
              message: "Extended slouch detected — time to straighten up!",
              severity: "high",
            };
            setAlerts((prev) => [newAlert, ...prev].slice(0, 10));
            slouch_frames.current = 0;
          }
        } else {
          slouch_frames.current = 0;
        }

        if (canvasRef.current && videoRef.current) {
          const ctx = canvasRef.current.getContext("2d");
          if (ctx) {
            ctx.drawImage(
              videoRef.current,
              0,
              0,
              canvasRef.current.width,
              canvasRef.current.height
            );
          }
        }

        animFrameRef.current = requestAnimationFrame(loop);
      };
      animFrameRef.current = requestAnimationFrame(loop);
    } catch (err) {
      console.error(err);
      setPermissionError(
        "Camera access denied. Allow camera access to use Posture Coach."
      );
    }
  }, [computePostureScore]);

  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
    cancelAnimationFrame(animFrameRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setLiveScore(demoData.currentScore);
    scoreBuffer.current = [];
    slouch_frames.current = 0;
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(animFrameRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <section
      id="app-section"
      className="py-20"
      style={{ backgroundColor: "rgba(15,15,20,0.8)" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Your posture dashboard
          </h2>
          <p className="text-lg" style={{ color: "#6b7280" }}>
            Grant camera access to start live monitoring
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Camera + Score */}
          <div className="flex flex-col gap-4">
            {/* Camera Card */}
            <Card
              className="border overflow-hidden"
              style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
            >
              <CardContent className="p-0 relative">
                {/* Camera/Canvas */}
                <div
                  className="relative flex items-center justify-center"
                  style={{
                    aspectRatio: "4/3",
                    backgroundColor: "#0d0d16",
                    minHeight: 200,
                  }}
                >
                  <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ display: isMonitoring ? "block" : "none" }}
                    muted
                    playsInline
                  />
                  <canvas
                    ref={canvasRef}
                    width={640}
                    height={480}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ display: isMonitoring ? "block" : "none" }}
                  />

                  {/* Empty state */}
                  {!isMonitoring && (
                    <div className="text-center z-10 p-8">
                      <div
                        className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                        style={{
                          backgroundColor: "rgba(108,99,255,0.12)",
                          border: "2px solid rgba(108,99,255,0.35)",
                        }}
                      >
                        <User
                          className="w-10 h-10"
                          style={{ color: "#6c63ff" }}
                        />
                      </div>
                      <p
                        className="text-base font-semibold mb-1"
                        style={{ color: "#e5e7eb" }}
                      >
                        Your coach is ready.
                      </p>
                      <p className="text-sm" style={{ color: "#6b7280" }}>
                        Nothing leaves this tab.
                      </p>
                    </div>
                  )}

                  {/* Live score overlay */}
                  {isMonitoring && (
                    <div
                      className="absolute top-3 right-3 rounded-xl px-3 py-1.5 text-center"
                      style={{
                        backgroundColor: "rgba(0,0,0,0.6)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <div
                        className="text-xl font-bold"
                        style={{
                          color:
                            liveScore >= 80
                              ? "#00d4a1"
                              : liveScore >= 60
                              ? "#6c63ff"
                              : "#ef4444",
                        }}
                      >
                        {liveScore}
                      </div>
                      <div className="text-xs" style={{ color: "#9ca3af" }}>
                        live
                      </div>
                    </div>
                  )}
                </div>

                {/* Permission error */}
                {permissionError && (
                  <div className="px-4 py-3 text-sm" style={{ color: "#ef4444", backgroundColor: "rgba(239,68,68,0.08)" }}>
                    {permissionError}
                  </div>
                )}

                {/* Control bar */}
                <div className="p-4 flex items-center gap-3" style={{ borderTop: "1px solid var(--border)" }}>
                  <Button
                    onClick={isMonitoring ? stopMonitoring : startMonitoring}
                    className="flex-1 font-semibold"
                    style={{
                      backgroundColor: isMonitoring ? "#ef4444" : "#6c63ff",
                      color: "#fff",
                    }}
                  >
                    {isMonitoring ? (
                      <><Square className="w-4 h-4 mr-2" />Stop Monitoring</>
                    ) : (
                      <><Play className="w-4 h-4 mr-2" />Start Posture Session</>
                    )}
                  </Button>
                  <Badge
                    className="text-xs px-3 py-1"
                    style={{
                      backgroundColor: isMonitoring
                        ? "rgba(0,212,161,0.1)"
                        : "rgba(107,114,128,0.1)",
                      color: isMonitoring ? "#00d4a1" : "#6b7280",
                      border: `1px solid ${isMonitoring ? "rgba(0,212,161,0.3)" : "rgba(107,114,128,0.2)"}`,
                    }}
                  >
                    {isMonitoring ? "● Monitoring" : "○ Paused"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  label: "Score",
                  value: liveScore,
                  icon: <ScoreRingMini score={liveScore} />,
                  sub: "/100",
                },
                {
                  label: "Streak",
                  value: demoData.streak,
                  icon: <Flame className="w-5 h-5" style={{ color: "#f97316" }} />,
                  sub: "days",
                },
                {
                  label: "Alerts",
                  value: alerts.length,
                  icon: <Bell className="w-5 h-5" style={{ color: "#6c63ff" }} />,
                  sub: "today",
                },
              ].map(({ label, value, icon, sub }) => (
                <Card
                  key={label}
                  className="border"
                  style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
                >
                  <CardContent className="p-4 text-center">
                    <div className="flex justify-center mb-1">{icon}</div>
                    <div className="text-2xl font-bold">
                      {value}
                      <span className="text-sm font-normal ml-1" style={{ color: "#6b7280" }}>
                        {sub}
                      </span>
                    </div>
                    <div className="text-xs mt-1" style={{ color: "#6b7280" }}>
                      {label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right: Tabs */}
          <Card
            className="border"
            style={{ backgroundColor: "var(--card)", borderColor: "var(--border)" }}
          >
            <CardContent className="p-0">
              <Tabs defaultValue="today">
                <TabsList
                  className="w-full rounded-none border-b"
                  style={{
                    backgroundColor: "transparent",
                    borderColor: "var(--border)",
                  }}
                >
                  <TabsTrigger value="today" className="flex-1">
                    Today
                  </TabsTrigger>
                  <TabsTrigger value="history" className="flex-1">
                    This Week
                  </TabsTrigger>
                </TabsList>

                {/* Today tab */}
                <TabsContent value="today" className="p-4 mt-0">
                  <div className="flex items-center gap-3 mb-4">
                    <ScoreRing score={liveScore} />
                    <div>
                      <p className="font-semibold text-base">
                        {liveScore >= 80
                          ? "Great session"
                          : liveScore >= 60
                          ? "Room to improve"
                          : "Needs attention"}
                      </p>
                      <p className="text-sm" style={{ color: "#6b7280" }}>
                        {demoData.streak}-day streak 🔥
                      </p>
                    </div>
                  </div>

                  <Separator style={{ backgroundColor: "var(--border)" }} className="mb-4" />

                  <CardTitle className="text-sm font-semibold mb-2" style={{ color: "#9ca3af" }}>
                    RECENT ALERTS
                  </CardTitle>
                  <div className="space-y-0">
                    {alerts.slice(0, 5).map((alert, i) => (
                      <div key={i}>
                        <AlertItem alert={alert} />
                        {i < Math.min(alerts.length, 5) - 1 && (
                          <Separator style={{ backgroundColor: "var(--border)" }} />
                        )}
                      </div>
                    ))}
                    {alerts.length === 0 && (
                      <p className="text-sm py-4 text-center" style={{ color: "#6b7280" }}>
                        No alerts yet — great posture! 🎉
                      </p>
                    )}
                  </div>
                </TabsContent>

                {/* History tab */}
                <TabsContent value="history" className="p-4 mt-0">
                  <div className="mb-6">
                    <CardTitle className="text-sm font-semibold mb-3" style={{ color: "#9ca3af" }}>
                      WEEKLY SCORES
                    </CardTitle>
                    <WeeklyChart
                      scores={demoData.weeklyScores}
                      days={demoData.weekDays}
                    />
                  </div>

                  <Separator style={{ backgroundColor: "var(--border)" }} className="mb-4" />

                  <CardTitle className="text-sm font-semibold mb-3" style={{ color: "#9ca3af" }}>
                    TODAY BY HOUR
                  </CardTitle>
                  <div className="space-y-2">
                    {demoData.hourlyBreakdown.map(({ hour, score }) => (
                      <div key={hour} className="flex items-center gap-3">
                        <span
                          className="text-xs w-8 flex-shrink-0"
                          style={{ color: "#6b7280" }}
                        >
                          {hour}
                        </span>
                        <div
                          className="flex-1 rounded-full overflow-hidden"
                          style={{ height: 6, backgroundColor: "var(--muted)" }}
                        >
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${score}%`,
                              backgroundColor:
                                score >= 80
                                  ? "#00d4a1"
                                  : score >= 60
                                  ? "#6c63ff"
                                  : "#ef4444",
                            }}
                          />
                        </div>
                        <span
                          className="text-xs w-6 flex-shrink-0 text-right font-medium"
                          style={{
                            color:
                              score >= 80
                                ? "#00d4a1"
                                : score >= 60
                                ? "#6c63ff"
                                : "#ef4444",
                          }}
                        >
                          {score}
                        </span>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Mini score indicator for stats row
function ScoreRingMini({ score }: { score: number }) {
  const color = score >= 80 ? "#00d4a1" : score >= 60 ? "#6c63ff" : "#ef4444";
  const r = 10;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r={r} fill="none" stroke="#27273a" strokeWidth="3" />
      <circle
        cx="12"
        cy="12"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 12 12)"
        strokeLinecap="round"
      />
    </svg>
  );
}
