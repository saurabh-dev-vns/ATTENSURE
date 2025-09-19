"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, TrendingUp, AlertTriangle, CheckCircle, LogOut, GraduationCap } from "lucide-react"
import { useAuth } from "./auth-guard"

export function StudentDashboard() {
  const { user, logout } = useAuth()

  const attendanceData = {
    overall: 87.3,
    thisMonth: 89.1,
    lastMonth: 85.5,
    required: 75,
    totalClasses: 45,
    attended: 39,
    absent: 6,
  }

  const monthlyBreakdown = [
    { month: "January", attendance: 92.1, classes: 20, attended: 18 },
    { month: "February", attendance: 85.5, classes: 18, attended: 15 },
    { month: "March", attendance: 89.1, classes: 7, attended: 6 },
  ]

  const recentClasses = [
    { subject: "Data Structures", date: "2024-03-15", status: "present", time: "09:00 AM" },
    { subject: "Computer Networks", date: "2024-03-14", status: "present", time: "11:00 AM" },
    { subject: "Database Systems", date: "2024-03-14", status: "absent", time: "02:00 PM" },
    { subject: "Software Engineering", date: "2024-03-13", status: "present", time: "10:00 AM" },
    { subject: "Operating Systems", date: "2024-03-13", status: "present", time: "03:00 PM" },
  ]

  const getStatusBadge = (status: string) => {
    return status === "present" ? (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Present</Badge>
    ) : (
      <Badge variant="destructive">Absent</Badge>
    )
  }

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 75) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Student Portal</h1>
              <p className="text-muted-foreground">Welcome back, Student!</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="/placeholder.svg?key=student" />
              <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <Button onClick={logout} variant="outline">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Attendance Overview */}
        <div className="grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Attendance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getAttendanceColor(attendanceData.overall)}`}>
                {attendanceData.overall}%
              </div>
              <Progress value={attendanceData.overall} className="mt-2" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getAttendanceColor(attendanceData.thisMonth)}`}>
                {attendanceData.thisMonth}%
              </div>
              <p className="text-xs text-muted-foreground">
                +{(attendanceData.thisMonth - attendanceData.lastMonth).toFixed(1)}% from last month
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Classes Attended</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{attendanceData.attended}</div>
              <p className="text-xs text-muted-foreground">out of {attendanceData.totalClasses} total classes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              {attendanceData.overall >= attendanceData.required ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
            </CardHeader>
            <CardContent>
              {attendanceData.overall >= attendanceData.required ? (
                <div className="text-2xl font-bold text-green-600">Good</div>
              ) : (
                <div className="text-2xl font-bold text-red-600">Low</div>
              )}
              <p className="text-xs text-muted-foreground">Required: {attendanceData.required}%</p>
            </CardContent>
          </Card>
        </div>

        {/* Alert if attendance is low */}
        {attendanceData.overall < attendanceData.required && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <span className="font-medium text-red-800">Attendance Alert</span>
              </div>
              <p className="text-sm text-red-700 mt-1">
                Your attendance is below the required {attendanceData.required}%. Please attend classes regularly to
                avoid academic penalties.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Monthly Breakdown and Recent Classes */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Breakdown</CardTitle>
              <CardDescription>Your attendance by month</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {monthlyBreakdown.map((month) => (
                <div key={month.month} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="font-medium">{month.month}</p>
                    <p className="text-sm text-muted-foreground">
                      {month.attended}/{month.classes} classes
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`font-bold ${getAttendanceColor(month.attendance)}`}>{month.attendance}%</div>
                    <Progress value={month.attendance} className="w-20 mt-1" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Classes</CardTitle>
              <CardDescription>Your latest attendance records</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentClasses.map((classItem, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="font-medium">{classItem.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {classItem.date} • {classItem.time}
                    </p>
                  </div>
                  <div className="text-right">{getStatusBadge(classItem.status)}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
