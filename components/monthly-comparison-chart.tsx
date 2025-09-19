"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { month: "Jan", current: 87.2, previous: 84.1 },
  { month: "Feb", current: 89.5, previous: 86.3 },
  { month: "Mar", current: 91.8, previous: 88.7 },
]

export function MonthlyComparisonChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="month" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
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
                  <div className="grid gap-2">
                    <span className="text-[0.70rem] uppercase text-muted-foreground">{label}</span>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[0.70rem] text-muted-foreground">Current</span>
                        <span className="font-bold text-primary">{payload[0].value}%</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[0.70rem] text-muted-foreground">Previous</span>
                        <span className="font-bold text-muted-foreground">{payload[1].value}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="current" fill="hsl(var(--primary))" />
        <Bar dataKey="previous" fill="hsl(var(--muted-foreground))" />
      </BarChart>
    </ResponsiveContainer>
  )
}
