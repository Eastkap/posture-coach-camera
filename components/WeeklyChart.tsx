"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from "recharts";

type Props = {
  scores: number[];
  days: string[];
};

const CustomTooltip = ({ active, payload, label }: {active?: boolean; payload?: Array<{value: number}>; label?: string}) => {
  if (active && payload?.length) {
    return (
      <div
        className="rounded-lg px-3 py-2 text-sm font-medium shadow-xl"
        style={{ backgroundColor: "#17171f", border: "1px solid #27273a", color: "#f8f8f8" }}
      >
        <div style={{ color: "#6b7280" }}>{label}</div>
        <div style={{ color: "#6c63ff" }}>Score: {payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export default function WeeklyChart({ scores, days }: Props) {
  const data = days.map((day, i) => ({ day, score: scores[i] }));

  return (
    <div className="w-full h-40">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="30%">
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />
          <YAxis domain={[0, 100]} hide />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(108,99,255,0.05)" }} />
          <Bar dataKey="score" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={
                  entry.score >= 80
                    ? "#00d4a1"
                    : entry.score >= 60
                    ? "#6c63ff"
                    : "#ef4444"
                }
                opacity={index === data.length - 1 ? 1 : 0.7}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
