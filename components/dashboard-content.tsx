"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bell, Search, Users, ClipboardCheck, TrendingUp, AlertTriangle } from "lucide-react"
import { AttendanceChart } from "./attendance-chart"
import { DepartmentChart } from "./department-chart"
import { useAuth } from "./auth-guard"

export function DashboardContent() {
  const { user } = useAuth()

  const stats = [
    {
      title: "Total Students",
      value: "1,247",
      change: "+12%",
      changeType: "positive" as const,
      icon: Users,
    },
    {
      title: "Today's Attendance",
      value: "87.3%",
      change: "+2.1%",
      changeType: "positive" as const,
      icon: ClipboardCheck,
    },
    {
      title: "Absentees Today",
      value: "158",
      change: "-5.2%",
      changeType: "negative" as const,
      icon: AlertTriangle,
    },
    {
      title: "Weekly Average",
      value: "89.1%",
      change: "+1.8%",
      changeType: "positive" as const,
      icon: TrendingUp,
    },
  ]

  const recentActivity = [
    {
      id: 1,
      student: "John Smith",
      action: "Marked present",
      time: "2 minutes ago",
      class: "CS-301",
    },
    {
      id: 2,
      student: "Sarah Johnson",
      action: "Marked absent",
      time: "5 minutes ago",
      class: "EE-201",
    },
    {
      id: 3,
      student: "Mike Davis",
      action: "Late arrival",
      time: "8 minutes ago",
      class: "ME-401",
    },
    {
      id: 4,
      student: "Emily Brown",
      action: "Marked present",
      time: "12 minutes ago",
      class: "CS-301",
    },
  ]

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">
            Welcome back, {user?.role === "admin" ? "Administrator" : "Professor"}
          </h1>
          <p className="text-muted-foreground">Here's what's happening with your attendance system today.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="Search students..." className="pl-10 w-64" />
          </div>
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
          </Button>
          <Avatar>
            <AvatarImage src="/professional-avatar.png" />
            <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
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
                </span>{" "}
                from last week
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Trends</CardTitle>
            <CardDescription>Daily attendance percentage over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Department Overview</CardTitle>
            <CardDescription>Attendance by department</CardDescription>
          </CardHeader>
          <CardContent>
            <DepartmentChart />
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest attendance updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {activity.student
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{activity.student}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      {activity.class}
                    </Badge>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <ClipboardCheck className="mr-2 h-4 w-4" />
              Mark Attendance
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Add Student
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Reports
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Bell className="mr-2 h-4 w-4" />
              Send Alerts
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
