"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { department: "CS", attendance: 92.1, students: 245 },
  { department: "CE", attendance: 90.2, students: 198 },
  { department: "EE", attendance: 88.7, students: 167 },
  { department: "IT", attendance: 87.9, students: 134 },
  { department: "ME", attendance: 85.3, students: 203 },
]

export function DepartmentAnalyticsChart() {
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
                  <div className="grid gap-2">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">Department: {label}</span>
                      <span className="font-bold text-muted-foreground">Attendance: {payload[0].value}%</span>
                      <span className="text-[0.70rem] text-muted-foreground">
                        Students: {payload[0].payload.students}
                      </span>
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
