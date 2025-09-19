"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Download, TrendingUp, TrendingDown, AlertTriangle, Users } from "lucide-react"
import { AttendanceTrendChart } from "./attendance-trend-chart"
import { DepartmentAnalyticsChart } from "./department-analytics-chart"
import { StudentPerformanceChart } from "./student-performance-chart"
import { MonthlyComparisonChart } from "./monthly-comparison-chart"

export function AnalyticsContent() {
  const [timeRange, setTimeRange] = useState("30d")
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  const overallStats = [
    {
      title: "Average Attendance",
      value: "87.3%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Best Performing Dept",
      value: "Computer Science",
      change: "92.1%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
    {
      title: "Students Below 75%",
      value: "23",
      change: "-5 from last month",
      changeType: "negative" as const,
      icon: AlertTriangle,
    },
    {
      title: "Improvement Rate",
      value: "+4.2%",
      change: "vs last period",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
  ]

  const departmentStats = [
    { name: "Computer Science", attendance: 92.1, students: 245, trend: "up" },
    { name: "Civil Engineering", attendance: 90.2, students: 198, trend: "up" },
    { name: "Electrical Engineering", attendance: 88.7, students: 167, trend: "down" },
    { name: "Information Technology", attendance: 87.9, students: 134, trend: "up" },
    { name: "Mechanical Engineering", attendance: 85.3, students: 203, trend: "down" },
  ]

  const lowAttendanceStudents = [
    { name: "Alex Johnson", rollNumber: "ME21045", attendance: 68.2, department: "Mechanical Engineering" },
    { name: "Maria Garcia", rollNumber: "EE21032", attendance: 71.5, department: "Electrical Engineering" },
    { name: "James Wilson", rollNumber: "CS21078", attendance: 72.8, department: "Computer Science" },
    { name: "Sarah Davis", rollNumber: "CE21019", attendance: 74.1, department: "Civil Engineering" },
    { name: "Michael Brown", rollNumber: "IT21056", attendance: 74.9, department: "Information Technology" },
  ]

  const topPerformers = [
    { name: "Emma Thompson", rollNumber: "CS21001", attendance: 98.5, department: "Computer Science" },
    { name: "David Lee", rollNumber: "EE21007", attendance: 97.8, department: "Electrical Engineering" },
    { name: "Lisa Chen", rollNumber: "ME21012", attendance: 96.9, department: "Mechanical Engineering" },
    { name: "Robert Kim", rollNumber: "CE21023", attendance: 96.2, department: "Civil Engineering" },
    { name: "Anna Rodriguez", rollNumber: "IT21034", attendance: 95.7, department: "Information Technology" },
  ]

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Analytics & Insights</h1>
          <p className="text-muted-foreground">Comprehensive attendance analytics and performance insights</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {overallStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>
                  {stat.change}
                </span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics */}
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Attendance Trends</TabsTrigger>
          <TabsTrigger value="departments">Department Analysis</TabsTrigger>
          <TabsTrigger value="students">Student Performance</TabsTrigger>
          <TabsTrigger value="insights">Key Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Daily Attendance Trends</CardTitle>
                <CardDescription>Attendance percentage over time</CardDescription>
              </CardHeader>
              <CardContent>
                <AttendanceTrendChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Monthly Comparison</CardTitle>
                <CardDescription>Current vs previous month</CardDescription>
              </CardHeader>
              <CardContent>
                <MonthlyComparisonChart />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="departments" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Attendance by department</CardDescription>
              </CardHeader>
              <CardContent>
                <DepartmentAnalyticsChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Department Statistics</CardTitle>
                <CardDescription>Detailed breakdown by department</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {departmentStats.map((dept) => (
                  <div key={dept.name} className="flex items-center justify-between p-3 rounded-lg border">
                    <div>
                      <p className="font-medium">{dept.name}</p>
                      <p className="text-sm text-muted-foreground">{dept.students} students</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{dept.attendance}%</span>
                        {dept.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <Progress value={dept.attendance} className="w-20 mt-1" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="students" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Student Performance Distribution</CardTitle>
                <CardDescription>Attendance distribution across all students</CardDescription>
              </CardHeader>
              <CardContent>
                <StudentPerformanceChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Performers</CardTitle>
                <CardDescription>Students with highest attendance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {topPerformers.map((student, index) => (
                  <div key={student.rollNumber} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <span className="text-sm font-bold text-green-800">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{student.attendance}%</Badge>
                      <p className="text-xs text-muted-foreground mt-1">{student.department}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Students Below 75% Attendance</CardTitle>
                <CardDescription>Students requiring attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {lowAttendanceStudents.map((student) => (
                  <div
                    key={student.rollNumber}
                    className="flex items-center justify-between p-3 rounded-lg border border-red-200 bg-red-50"
                  >
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="destructive">{student.attendance}%</Badge>
                      <p className="text-xs text-muted-foreground mt-1">{student.department}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
                <CardDescription>Important findings and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-green-800">Positive Trend</span>
                  </div>
                  <p className="text-sm text-green-700">
                    Overall attendance has improved by 4.2% compared to last month, with Computer Science leading the
                    improvement.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium text-yellow-800">Attention Required</span>
                  </div>
                  <p className="text-sm text-yellow-700">
                    23 students are below the 75% attendance threshold and may need intervention to avoid academic
                    penalties.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-blue-800">Department Focus</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Mechanical Engineering shows the lowest attendance rate at 85.3%. Consider targeted interventions
                    for this department.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
