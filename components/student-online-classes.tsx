"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Video, VideoOff, Mic, MicOff, Users, Clock, Search, Calendar, LogOut, GraduationCap, Hand } from "lucide-react"
import { useAuth } from "./auth-guard"
import { useToast } from "@/hooks/use-toast"

interface OnlineClass {
  id: string
  title: string
  subject: string
  instructor: string
  startTime: string
  duration: number
  status: "scheduled" | "live" | "ended"
  participants: number
  maxParticipants: number
  description: string
  meetingId: string
}

export function StudentOnlineClasses() {
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const [classes] = useState<OnlineClass[]>([
    {
      id: "1",
      title: "Data Structures - Trees and Graphs",
      subject: "Computer Science",
      instructor: "Dr. Smith",
      startTime: "2024-03-15T10:00:00",
      duration: 90,
      status: "scheduled",
      participants: 0,
      maxParticipants: 50,
      description: "Introduction to tree data structures and graph algorithms",
      meetingId: "CS301-001",
    },
    {
      id: "2",
      title: "Database Design Principles",
      subject: "Database Systems",
      instructor: "Prof. Johnson",
      startTime: "2024-03-15T14:00:00",
      duration: 120,
      status: "live",
      participants: 23,
      maxParticipants: 40,
      description: "Advanced database design patterns and normalization",
      meetingId: "DB401-002",
    },
    {
      id: "3",
      title: "Software Engineering Principles",
      subject: "Software Engineering",
      instructor: "Dr. Wilson",
      startTime: "2024-03-14T16:00:00",
      duration: 90,
      status: "ended",
      participants: 35,
      maxParticipants: 45,
      description: "SOLID principles and design patterns in software development",
      meetingId: "SE501-003",
    },
  ])

  const [selectedClass, setSelectedClass] = useState<OnlineClass | null>(null)
  const [isClassroomOpen, setIsClassroomOpen] = useState(false)

  const handleJoinClass = (classItem: OnlineClass) => {
    setSelectedClass(classItem)
    setIsClassroomOpen(true)
    toast({
      title: "Joined Class",
      description: `You have joined ${classItem.title}`,
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge variant="outline">Scheduled</Badge>
      case "live":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Live</Badge>
      case "ended":
        return <Badge variant="secondary">Ended</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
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
              <h1 className="text-2xl font-bold">Online Classes</h1>
              <p className="text-muted-foreground">Join your virtual classes</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input placeholder="Search classes..." className="pl-10 w-64" />
            </div>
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
        {/* Live Classes Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Live Classes</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classes
              .filter((c) => c.status === "live")
              .map((classItem) => (
                <Card key={classItem.id} className="border-green-200 bg-green-50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{classItem.title}</CardTitle>
                        <CardDescription>{classItem.subject}</CardDescription>
                        <p className="text-sm text-muted-foreground">by {classItem.instructor}</p>
                      </div>
                      {getStatusBadge(classItem.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {classItem.participants}/{classItem.maxParticipants} participants
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{classItem.description}</p>
                    <Button
                      onClick={() => handleJoinClass(classItem)}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <Video className="mr-2 h-4 w-4" />
                      Join Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>

        {/* Scheduled Classes Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Scheduled Classes</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classes
              .filter((c) => c.status === "scheduled")
              .map((classItem) => (
                <Card key={classItem.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{classItem.title}</CardTitle>
                        <CardDescription>{classItem.subject}</CardDescription>
                        <p className="text-sm text-muted-foreground">by {classItem.instructor}</p>
                      </div>
                      {getStatusBadge(classItem.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(classItem.startTime).toLocaleString()}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {classItem.duration} minutes
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{classItem.description}</p>
                    <Button variant="outline" className="w-full bg-transparent" disabled>
                      Starts {new Date(classItem.startTime).toLocaleDateString()}
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>

        {/* Past Classes Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Past Classes</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classes
              .filter((c) => c.status === "ended")
              .map((classItem) => (
                <Card key={classItem.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{classItem.title}</CardTitle>
                        <CardDescription>{classItem.subject}</CardDescription>
                        <p className="text-sm text-muted-foreground">by {classItem.instructor}</p>
                      </div>
                      {getStatusBadge(classItem.status)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(classItem.startTime).toLocaleString()}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{classItem.description}</p>
                    <Button variant="outline" className="w-full bg-transparent" disabled>
                      Class Ended
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>

      {/* Student Virtual Classroom Modal */}
      <Dialog open={isClassroomOpen} onOpenChange={setIsClassroomOpen}>
        <DialogContent className="sm:max-w-[800px] h-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedClass?.title} - Virtual Classroom</DialogTitle>
            <DialogDescription>
              Meeting ID: {selectedClass?.meetingId} | Instructor: {selectedClass?.instructor}
            </DialogDescription>
          </DialogHeader>
          {selectedClass && (
            <StudentVirtualClassroom classData={selectedClass} onLeaveClass={() => setIsClassroomOpen(false)} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function StudentVirtualClassroom({ classData, onLeaveClass }: { classData: OnlineClass; onLeaveClass: () => void }) {
  const [isVideoOn, setIsVideoOn] = useState(false)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [isHandRaised, setIsHandRaised] = useState(false)
  const [participants] = useState([
    { id: "instructor", name: classData.instructor, isVideoOn: true, isAudioOn: true, isInstructor: true },
    { id: "1", name: "John Smith", isVideoOn: true, isAudioOn: true, isInstructor: false },
    { id: "2", name: "Sarah Johnson", isVideoOn: false, isAudioOn: true, isInstructor: false },
    { id: "3", name: "Mike Davis", isVideoOn: true, isAudioOn: false, isInstructor: false },
  ])

  return (
    <div className="flex flex-col h-full">
      {/* Main Video Area - Instructor View */}
      <div className="flex-1 bg-gray-900 rounded-lg relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <div className="text-white text-center">
              <Video className="h-16 w-16 mx-auto mb-4" />
              <p className="text-lg font-semibold">{classData.instructor}</p>
              <p className="text-sm opacity-75">Instructor</p>
            </div>
          </div>
        </div>

        {/* Participants Grid */}
        <div className="absolute top-4 right-4 space-y-2 max-h-96 overflow-y-auto">
          {participants
            .filter((p) => !p.isInstructor)
            .map((participant) => (
              <div key={participant.id} className="w-32 h-24 bg-gray-800 rounded-lg relative overflow-hidden">
                {participant.isVideoOn ? (
                  <div className="w-full h-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs">
                        {participant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                    <VideoOff className="h-4 w-4 text-gray-400" />
                  </div>
                )}
                <div className="absolute bottom-1 left-1 right-1">
                  <p className="text-xs text-white truncate">{participant.name}</p>
                </div>
                {!participant.isAudioOn && (
                  <div className="absolute top-1 right-1">
                    <MicOff className="h-3 w-3 text-red-400" />
                  </div>
                )}
              </div>
            ))}

          {/* Your own video */}
          <div className="w-32 h-24 bg-gray-800 rounded-lg relative overflow-hidden border-2 border-blue-500">
            {isVideoOn ? (
              <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs">You</AvatarFallback>
                </Avatar>
              </div>
            ) : (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <VideoOff className="h-4 w-4 text-gray-400" />
              </div>
            )}
            <div className="absolute bottom-1 left-1 right-1">
              <p className="text-xs text-white truncate">You</p>
            </div>
            {!isAudioOn && (
              <div className="absolute top-1 right-1">
                <MicOff className="h-3 w-3 text-red-400" />
              </div>
            )}
            {isHandRaised && (
              <div className="absolute top-1 left-1">
                <Hand className="h-3 w-3 text-yellow-400" />
              </div>
            )}
          </div>
        </div>

        {/* Class Info Overlay */}
        <div className="absolute top-4 left-4 bg-black/50 text-white p-3 rounded-lg">
          <p className="font-semibold">{classData.title}</p>
          <p className="text-sm opacity-75">{participants.length} participants</p>
        </div>
      </div>

      {/* Student Controls */}
      <div className="flex items-center justify-center gap-4 p-4 bg-gray-100 rounded-b-lg">
        <Button variant={isAudioOn ? "default" : "destructive"} size="icon" onClick={() => setIsAudioOn(!isAudioOn)}>
          {isAudioOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
        </Button>
        <Button variant={isVideoOn ? "default" : "destructive"} size="icon" onClick={() => setIsVideoOn(!isVideoOn)}>
          {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
        </Button>
        <Button
          variant={isHandRaised ? "default" : "outline"}
          size="icon"
          onClick={() => setIsHandRaised(!isHandRaised)}
        >
          <Hand className="h-4 w-4" />
        </Button>
        <Button variant="destructive" onClick={onLeaveClass}>
          Leave Class
        </Button>
      </div>
    </div>
  )
}
