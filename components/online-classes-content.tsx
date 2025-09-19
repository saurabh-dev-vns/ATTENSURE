"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Video, VideoOff, Mic, MicOff, Users, Clock, Plus, Play, Square, Search, Calendar } from "lucide-react"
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

export function OnlineClassesContent() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [classes, setClasses] = useState<OnlineClass[]>([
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
  ])

  const [selectedClass, setSelectedClass] = useState<OnlineClass | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isClassroomOpen, setIsClassroomOpen] = useState(false)
  const [newClass, setNewClass] = useState({
    title: "",
    subject: "",
    startTime: "",
    duration: 60,
    maxParticipants: 30,
    description: "",
  })

  const handleCreateClass = () => {
    const classData: OnlineClass = {
      id: Date.now().toString(),
      title: newClass.title,
      subject: newClass.subject,
      instructor: user?.email || "Unknown",
      startTime: newClass.startTime,
      duration: newClass.duration,
      status: "scheduled",
      participants: 0,
      maxParticipants: newClass.maxParticipants,
      description: newClass.description,
      meetingId: `${newClass.subject.replace(/\s+/g, "").toUpperCase()}-${Date.now().toString().slice(-3)}`,
    }

    setClasses([...classes, classData])
    setIsCreateDialogOpen(false)
    setNewClass({
      title: "",
      subject: "",
      startTime: "",
      duration: 60,
      maxParticipants: 30,
      description: "",
    })

    toast({
      title: "Class Created",
      description: "Your online class has been scheduled successfully.",
    })
  }

  const handleStartClass = (classId: string) => {
    setClasses(classes.map((c) => (c.id === classId ? { ...c, status: "live" as const } : c)))
    const classToStart = classes.find((c) => c.id === classId)
    if (classToStart) {
      setSelectedClass(classToStart)
      setIsClassroomOpen(true)
    }
    toast({
      title: "Class Started",
      description: "Your online class is now live!",
    })
  }

  const handleEndClass = (classId: string) => {
    setClasses(classes.map((c) => (c.id === classId ? { ...c, status: "ended" as const } : c)))
    setIsClassroomOpen(false)
    toast({
      title: "Class Ended",
      description: "The online class has been ended.",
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
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Online Classes</h1>
          <p className="text-muted-foreground">Manage and conduct your virtual classes</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input placeholder="Search classes..." className="pl-10 w-64" />
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Class
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Online Class</DialogTitle>
                <DialogDescription>Set up a new virtual classroom session for your students.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Class Title</Label>
                  <Input
                    id="title"
                    value={newClass.title}
                    onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
                    placeholder="e.g., Introduction to React"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={newClass.subject}
                    onChange={(e) => setNewClass({ ...newClass, subject: e.target.value })}
                    placeholder="e.g., Computer Science"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="datetime-local"
                    value={newClass.startTime}
                    onChange={(e) => setNewClass({ ...newClass, startTime: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Select
                    value={newClass.duration.toString()}
                    onValueChange={(value) => setNewClass({ ...newClass, duration: Number.parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="90">1.5 hours</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="maxParticipants">Max Participants</Label>
                  <Input
                    id="maxParticipants"
                    type="number"
                    value={newClass.maxParticipants}
                    onChange={(e) => setNewClass({ ...newClass, maxParticipants: Number.parseInt(e.target.value) })}
                    min="1"
                    max="100"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newClass.description}
                    onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
                    placeholder="Brief description of the class content..."
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateClass}>Create Class</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((classItem) => (
          <Card key={classItem.id} className="relative">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{classItem.title}</CardTitle>
                  <CardDescription>{classItem.subject}</CardDescription>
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
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                {classItem.participants}/{classItem.maxParticipants} participants
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">{classItem.description}</p>
              <div className="flex gap-2">
                {classItem.status === "scheduled" && (
                  <Button onClick={() => handleStartClass(classItem.id)} className="flex-1">
                    <Play className="mr-2 h-4 w-4" />
                    Start Class
                  </Button>
                )}
                {classItem.status === "live" && (
                  <>
                    <Button
                      onClick={() => {
                        setSelectedClass(classItem)
                        setIsClassroomOpen(true)
                      }}
                      className="flex-1"
                    >
                      <Video className="mr-2 h-4 w-4" />
                      Join Class
                    </Button>
                    <Button onClick={() => handleEndClass(classItem.id)} variant="destructive">
                      <Square className="h-4 w-4" />
                    </Button>
                  </>
                )}
                {classItem.status === "ended" && (
                  <Button variant="outline" className="flex-1 bg-transparent" disabled>
                    Class Ended
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Virtual Classroom Modal */}
      <Dialog open={isClassroomOpen} onOpenChange={setIsClassroomOpen}>
        <DialogContent className="sm:max-w-[800px] h-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedClass?.title} - Virtual Classroom</DialogTitle>
            <DialogDescription>Meeting ID: {selectedClass?.meetingId}</DialogDescription>
          </DialogHeader>
          {selectedClass && (
            <VirtualClassroom classData={selectedClass} onEndClass={() => handleEndClass(selectedClass.id)} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

function VirtualClassroom({ classData, onEndClass }: { classData: OnlineClass; onEndClass: () => void }) {
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isAudioOn, setIsAudioOn] = useState(true)
  const [participants] = useState([
    { id: "1", name: "John Smith", isVideoOn: true, isAudioOn: true },
    { id: "2", name: "Sarah Johnson", isVideoOn: false, isAudioOn: true },
    { id: "3", name: "Mike Davis", isVideoOn: true, isAudioOn: false },
  ])

  return (
    <div className="flex flex-col h-full">
      {/* Main Video Area */}
      <div className="flex-1 bg-gray-900 rounded-lg relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          {isVideoOn ? (
            <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <div className="text-white text-center">
                <Video className="h-16 w-16 mx-auto mb-4" />
                <p className="text-lg font-semibold">Instructor Camera</p>
                <p className="text-sm opacity-75">WebRTC Simulation Active</p>
              </div>
            </div>
          ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center">
              <div className="text-white text-center">
                <VideoOff className="h-16 w-16 mx-auto mb-4" />
                <p className="text-lg font-semibold">Camera Off</p>
              </div>
            </div>
          )}
        </div>

        {/* Participants Grid */}
        <div className="absolute top-4 right-4 space-y-2">
          {participants.map((participant) => (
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
        </div>

        {/* Class Info Overlay */}
        <div className="absolute top-4 left-4 bg-black/50 text-white p-3 rounded-lg">
          <p className="font-semibold">{classData.title}</p>
          <p className="text-sm opacity-75">{participants.length + 1} participants</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 p-4 bg-gray-100 rounded-b-lg">
        <Button variant={isAudioOn ? "default" : "destructive"} size="icon" onClick={() => setIsAudioOn(!isAudioOn)}>
          {isAudioOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
        </Button>
        <Button variant={isVideoOn ? "default" : "destructive"} size="icon" onClick={() => setIsVideoOn(!isVideoOn)}>
          {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
        </Button>
        <Button variant="destructive" onClick={onEndClass}>
          <Square className="mr-2 h-4 w-4" />
          End Class
        </Button>
      </div>
    </div>
  )
}
