export const demoData = {
  currentScore: 84,
  streak: 4,
  todayAlerts: 3,
  weeklyScores: [71, 78, 65, 82, 90, 84, 88],
  weekDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  hourlyBreakdown: [
    { hour: "9am", score: 92 },
    { hour: "10am", score: 88 },
    { hour: "11am", score: 75 },
    { hour: "12pm", score: 60 },
    { hour: "1pm", score: 55 },
    { hour: "2pm", score: 79 },
    { hour: "3pm", score: 84 },
  ],
  recentAlerts: [
    {
      time: "11:47 AM",
      message: "Slouching detected — shoulders rolling forward",
      severity: "medium" as const,
    },
    {
      time: "12:32 PM",
      message: "Head tilt — check your monitor height",
      severity: "low" as const,
    },
    {
      time: "1:15 PM",
      message: "Extended slouch (3+ min) — time to stand up!",
      severity: "high" as const,
    },
  ],
};

export type Alert = (typeof demoData.recentAlerts)[0];
export type HourlyPoint = (typeof demoData.hourlyBreakdown)[0];
