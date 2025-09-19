"use client"

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { date: "Jan 1", attendance: 82.5 },
  { date: "Jan 8", attendance: 85.2 },
  { date: "Jan 15", attendance: 88.1 },
  { date: "Jan 22", attendance: 86.7 },
  { date: "Jan 29", attendance: 89.3 },
  { date: "Feb 5", attendance: 91.2 },
  { date: "Feb 12", attendance: 87.8 },
  { date: "Feb 19", attendance: 90.5 },
  { date: "Feb 26", attendance: 92.1 },
  { date: "Mar 5", attendance: 89.7 },
  { date: "Mar 12", attendance: 91.8 },
  { date: "Mar 19", attendance: 87.3 },
]

export function AttendanceTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}%`}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">{label}</span>
                      <span className="font-bold text-muted-foreground">{payload[0].value}%</span>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Area
          type="monotone"
          dataKey="attendance"
          stroke="hsl(var(--primary))"
          fillOpacity={1}
          fill="url(#attendanceGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
