"use client"

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from "recharts"

const data = [
  { name: "Excellent (90-100%)", value: 35, color: "hsl(var(--chart-1))" },
  { name: "Good (80-89%)", value: 42, color: "hsl(var(--chart-2))" },
  { name: "Average (75-79%)", value: 18, color: "hsl(var(--chart-3))" },
  { name: "Below Average (<75%)", value: 5, color: "hsl(var(--destructive))" },
]

export function StudentPerformanceChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="grid gap-2">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">{payload[0].payload.name}</span>
                      <span className="font-bold text-muted-foreground">{payload[0].value}% of students</span>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
