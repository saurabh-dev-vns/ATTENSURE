"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  {
    department: "CS",
    attendance: 92.1,
  },
  {
    department: "EE",
    attendance: 88.7,
  },
  {
    department: "ME",
    attendance: 85.3,
  },
  {
    department: "CE",
    attendance: 90.2,
  },
  {
    department: "IT",
    attendance: 87.9,
  },
]

export function DepartmentChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <XAxis dataKey="department" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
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
        <Bar
          dataKey="attendance"
          style={{
            fill: "hsl(var(--primary))",
          }}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
