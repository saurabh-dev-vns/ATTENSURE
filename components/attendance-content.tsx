"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "@/hooks/use-toast"
import { Search, Filter, QrCode, UserCheck, UserX, Calendar, Download } from "lucide-react"
import { QRScanner } from "./qr-scanner"

interface Student {
  id: string
  name: string
  rollNumber: string
  department: string
  class: string
  status: "present" | "absent" | "late"
  lastSeen?: string
}

export function AttendanceContent() {
  const [students, setStudents] = useState<Student[]>([
    {
      id: "1",
      name: "John Smith",
      rollNumber: "CS21001",
      department: "Computer Science",
      class: "CS-301",
      status: "present",
      lastSeen: "09:15 AM",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      rollNumber: "EE21002",
      department: "Electrical Engineering",
      class: "EE-201",
      status: "absent",
    },
    {
      id: "3",
      name: "Mike Davis",
      rollNumber: "ME21003",
      department: "Mechanical Engineering",
      class: "ME-401",
      status: "late",
      lastSeen: "09:45 AM",
    },
    {
      id: "4",
      name: "Emily Brown",
      rollNumber: "CS21004",
      department: "Computer Science",
      class: "CS-301",
      status: "present",
      lastSeen: "09:10 AM",
    },
    {
      id: "5",
      name: "David Wilson",
      rollNumber: "IT21005",
      department: "Information Technology",
      class: "IT-202",
      status: "absent",
    },
    {
      id: "6",
      name: "Lisa Anderson",
      rollNumber: "CE21006",
      department: "Civil Engineering",
      class: "CE-301",
      status: "present",
      lastSeen: "09:20 AM",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [classFilter, setClassFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = departmentFilter === "all" || student.department === departmentFilter
    const matchesClass = classFilter === "all" || student.class === classFilter
    const matchesStatus = statusFilter === "all" || student.status === statusFilter

    return matchesSearch && matchesDepartment && matchesClass && matchesStatus
  })

  const updateStudentStatus = (studentId: string, status: "present" | "absent" | "late") => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId
          ? {
              ...student,
              status,
              lastSeen:
                status === "present" || status === "late"
                  ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                  : undefined,
            }
          : student,
      ),
    )
    toast({
      title: "Attendance Updated",
      description: `Student marked as ${status}`,
    })
  }

  const markAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({
        ...student,
        status: "present" as const,
        lastSeen: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      })),
    )
    toast({
      title: "Bulk Update",
      description: "All students marked as present",
    })
  }

  const markAllAbsent = () => {
    setStudents((prev) =>
      prev.map((student) => ({
        ...student,
        status: "absent" as const,
        lastSeen: undefined,
      })),
    )
    toast({
      title: "Bulk Update",
      description: "All students marked as absent",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Present</Badge>
      case "absent":
        return <Badge variant="destructive">Absent</Badge>
      case "late":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Late</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const presentCount = students.filter((s) => s.status === "present").length
  const absentCount = students.filter((s) => s.status === "absent").length
  const lateCount = students.filter((s) => s.status === "late").length
  const attendancePercentage = (((presentCount + lateCount) / students.length) * 100).toFixed(1)

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Attendance Management</h1>
          <p className="text-muted-foreground">Track and manage student attendance</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <QrCode className="mr-2 h-4 w-4" />
                QR Scanner
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>QR Code Scanner</DialogTitle>
                <DialogDescription>Scan student QR codes to mark attendance automatically</DialogDescription>
              </DialogHeader>
              <QRScanner onScan={(data) => console.log("Scanned:", data)} />
            </DialogContent>
          </Dialog>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{presentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{absentCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{attendancePercentage}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Tracking</CardTitle>
          <CardDescription>Manage student attendance for {new Date(selectedDate).toLocaleDateString()}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Date and Search */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-40"
              />
            </div>
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Computer Science">Computer Science</SelectItem>
                <SelectItem value="Electrical Engineering">Electrical Engineering</SelectItem>
                <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                <SelectItem value="Civil Engineering">Civil Engineering</SelectItem>
                <SelectItem value="Information Technology">Information Technology</SelectItem>
              </SelectContent>
            </Select>
            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                <SelectItem value="CS-301">CS-301</SelectItem>
                <SelectItem value="EE-201">EE-201</SelectItem>
                <SelectItem value="ME-401">ME-401</SelectItem>
                <SelectItem value="CE-301">CE-301</SelectItem>
                <SelectItem value="IT-202">IT-202</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
                <SelectItem value="late">Late</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bulk Actions */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Bulk Actions:</span>
            <Button onClick={markAllPresent} variant="outline" size="sm">
              <UserCheck className="mr-2 h-4 w-4" />
              Mark All Present
            </Button>
            <Button onClick={markAllAbsent} variant="outline" size="sm">
              <UserX className="mr-2 h-4 w-4" />
              Mark All Absent
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead>Roll Number</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Seen</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.rollNumber}</TableCell>
                  <TableCell>{student.department}</TableCell>
                  <TableCell>{student.class}</TableCell>
                  <TableCell>{getStatusBadge(student.status)}</TableCell>
                  <TableCell>{student.lastSeen || "-"}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        onClick={() => updateStudentStatus(student.id, "present")}
                        size="sm"
                        variant={student.status === "present" ? "default" : "outline"}
                        className="h-8 px-2"
                      >
                        Present
                      </Button>
                      <Button
                        onClick={() => updateStudentStatus(student.id, "absent")}
                        size="sm"
                        variant={student.status === "absent" ? "destructive" : "outline"}
                        className="h-8 px-2"
                      >
                        Absent
                      </Button>
                      <Button
                        onClick={() => updateStudentStatus(student.id, "late")}
                        size="sm"
                        variant={student.status === "late" ? "secondary" : "outline"}
                        className="h-8 px-2"
                      >
                        Late
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
