"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "@/hooks/use-toast"
import { Camera, Play, CheckCircle, AlertTriangle, Users, Eye, RefreshCw, Download } from "lucide-react"

interface AuditResult {
  id: string
  timestamp: string
  studentsDetected: number
  studentsExpected: number
  mismatches: number
  camerasOnline: number
  totalCameras: number
  status: "completed" | "running" | "failed"
  duration: string
  accuracy: number
}

interface CameraStatus {
  id: string
  name: string
  location: string
  status: "online" | "offline" | "maintenance"
  lastFrame: string
  resolution: string
  fps: number
}

interface DetectionResult {
  studentId: string
  studentName: string
  confidence: number
  timestamp: string
  camera: string
  action: "detected" | "corrected" | "flagged"
}

export function CCTVAuditContent() {
  const [isRunningAudit, setIsRunningAudit] = useState(false)
  const [currentAudit, setCurrentAudit] = useState<AuditResult | null>(null)

  const [auditHistory] = useState<AuditResult[]>([
    {
      id: "audit-001",
      timestamp: "2024-03-15 09:30:00",
      studentsDetected: 42,
      studentsExpected: 44,
      mismatches: 2,
      camerasOnline: 5,
      totalCameras: 5,
      status: "completed",
      duration: "2m 34s",
      accuracy: 95.5,
    },
    {
      id: "audit-002",
      timestamp: "2024-03-15 08:15:00",
      studentsDetected: 38,
      studentsExpected: 40,
      mismatches: 1,
      camerasOnline: 5,
      totalCameras: 5,
      status: "completed",
      duration: "2m 18s",
      accuracy: 97.5,
    },
    {
      id: "audit-003",
      timestamp: "2024-03-14 14:45:00",
      studentsDetected: 35,
      studentsExpected: 36,
      mismatches: 0,
      camerasOnline: 4,
      totalCameras: 5,
      status: "completed",
      duration: "3m 12s",
      accuracy: 97.2,
    },
  ])

  const [cameraStatuses] = useState<CameraStatus[]>([
    {
      id: "cam-001",
      name: "Main Entrance Camera",
      location: "Building A - Entrance",
      status: "online",
      lastFrame: "2 seconds ago",
      resolution: "1920x1080",
      fps: 30,
    },
    {
      id: "cam-002",
      name: "Lab 1 Camera",
      location: "Computer Lab 1",
      status: "online",
      lastFrame: "1 second ago",
      resolution: "1920x1080",
      fps: 30,
    },
    {
      id: "cam-003",
      name: "Lab 2 Camera",
      location: "Computer Lab 2",
      status: "online",
      lastFrame: "3 seconds ago",
      resolution: "1920x1080",
      fps: 30,
    },
    {
      id: "cam-004",
      name: "Corridor Camera",
      location: "Main Corridor",
      status: "online",
      lastFrame: "1 second ago",
      resolution: "1920x1080",
      fps: 30,
    },
    {
      id: "cam-005",
      name: "Exit Camera",
      location: "Building A - Exit",
      status: "maintenance",
      lastFrame: "15 minutes ago",
      resolution: "1920x1080",
      fps: 0,
    },
  ])

  const [detectionResults] = useState<DetectionResult[]>([
    {
      studentId: "CS21001",
      studentName: "John Smith",
      confidence: 98.5,
      timestamp: "09:30:15",
      camera: "Lab 1 Camera",
      action: "detected",
    },
    {
      studentId: "CS21002",
      studentName: "Sarah Johnson",
      confidence: 96.2,
      timestamp: "09:30:18",
      camera: "Lab 1 Camera",
      action: "detected",
    },
    {
      studentId: "EE21003",
      studentName: "Mike Davis",
      confidence: 89.1,
      timestamp: "09:30:22",
      camera: "Main Entrance Camera",
      action: "corrected",
    },
    {
      studentId: "UNKNOWN",
      studentName: "Unidentified Person",
      confidence: 45.3,
      timestamp: "09:30:45",
      camera: "Corridor Camera",
      action: "flagged",
    },
  ])

  const runAudit = async () => {
    setIsRunningAudit(true)
    setCurrentAudit({
      id: `audit-${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
      studentsDetected: 0,
      studentsExpected: 44,
      mismatches: 0,
      camerasOnline: cameraStatuses.filter((c) => c.status === "online").length,
      totalCameras: cameraStatuses.length,
      status: "running",
      duration: "0s",
      accuracy: 0,
    })

    // Simulate audit process
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 300))
      setCurrentAudit((prev) =>
        prev
          ? {
              ...prev,
              studentsDetected: Math.floor((i / 100) * 42),
              accuracy: 95 + Math.random() * 5,
            }
          : null,
      )
    }

    // Complete audit
    setCurrentAudit((prev) =>
      prev
        ? {
            ...prev,
            status: "completed",
            studentsDetected: 42,
            mismatches: 2,
            duration: "2m 34s",
            accuracy: 95.5,
          }
        : null,
    )

    setIsRunningAudit(false)
    toast({
      title: "Audit Completed",
      description: "CCTV audit has been completed successfully",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
      case "running":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Running</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getCameraStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Online</Badge>
      case "offline":
        return <Badge variant="destructive">Offline</Badge>
      case "maintenance":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Maintenance</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getActionBadge = (action: string) => {
    switch (action) {
      case "detected":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Detected</Badge>
      case "corrected":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Corrected</Badge>
      case "flagged":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Flagged</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const onlineCameras = cameraStatuses.filter((c) => c.status === "online").length
  const latestAudit = auditHistory[0]

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">CCTV Audit System</h1>
          <p className="text-muted-foreground">Automated attendance verification through camera analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={runAudit} disabled={isRunningAudit}>
            {isRunningAudit ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Running Audit...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Run Audit
              </>
            )}
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Current Audit Status */}
      {currentAudit && (
        <Card
          className={currentAudit.status === "running" ? "border-blue-200 bg-blue-50" : "border-green-200 bg-green-50"}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Current Audit Status
              </CardTitle>
              {getStatusBadge(currentAudit.status)}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <p className="text-sm text-muted-foreground">Students Detected</p>
                <p className="text-2xl font-bold">{currentAudit.studentsDetected}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Expected</p>
                <p className="text-2xl font-bold">{currentAudit.studentsExpected}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cameras Online</p>
                <p className="text-2xl font-bold">
                  {currentAudit.camerasOnline}/{currentAudit.totalCameras}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Accuracy</p>
                <p className="text-2xl font-bold">{currentAudit.accuracy.toFixed(1)}%</p>
              </div>
            </div>
            {currentAudit.status === "running" && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Processing...</span>
                  <span className="text-sm text-muted-foreground">
                    {Math.floor((currentAudit.studentsDetected / currentAudit.studentsExpected) * 100)}%
                  </span>
                </div>
                <Progress value={(currentAudit.studentsDetected / currentAudit.studentsExpected) * 100} />
              </div>
            )}
            {currentAudit.status === "completed" && currentAudit.mismatches > 0 && (
              <div className="mt-4 p-3 rounded-lg bg-yellow-100 border border-yellow-200">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">
                    {currentAudit.mismatches} mismatch{currentAudit.mismatches > 1 ? "es" : ""} found and corrected
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cameras Online</CardTitle>
            <Camera className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {onlineCameras}/{cameraStatuses.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {((onlineCameras / cameraStatuses.length) * 100).toFixed(0)}% operational
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Audit</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestAudit?.studentsDetected || 0}</div>
            <p className="text-xs text-muted-foreground">students detected</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
            <Eye className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestAudit?.accuracy.toFixed(1) || 0}%</div>
            <p className="text-xs text-muted-foreground">detection accuracy</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mismatches</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{latestAudit?.mismatches || 0}</div>
            <p className="text-xs text-muted-foreground">found and corrected</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different views */}
      <Tabs defaultValue="history" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="history">Audit History</TabsTrigger>
          <TabsTrigger value="cameras">Camera Status</TabsTrigger>
          <TabsTrigger value="detections">Detection Results</TabsTrigger>
        </TabsList>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Audit History</CardTitle>
              <CardDescription>Previous CCTV audit results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditHistory.map((audit) => (
                  <div key={audit.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Camera className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{audit.timestamp}</p>
                        <p className="text-sm text-muted-foreground">
                          {audit.studentsDetected} students detected • {audit.duration} duration
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getStatusBadge(audit.status)}
                      <p className="text-sm text-muted-foreground mt-1">{audit.accuracy}% accuracy</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cameras">
          <Card>
            <CardHeader>
              <CardTitle>Camera Status</CardTitle>
              <CardDescription>Real-time status of all CCTV cameras</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cameraStatuses.map((camera) => (
                  <div key={camera.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          camera.status === "online"
                            ? "bg-green-100"
                            : camera.status === "maintenance"
                              ? "bg-yellow-100"
                              : "bg-red-100"
                        }`}
                      >
                        <Camera
                          className={`h-6 w-6 ${
                            camera.status === "online"
                              ? "text-green-600"
                              : camera.status === "maintenance"
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-medium">{camera.name}</p>
                        <p className="text-sm text-muted-foreground">{camera.location}</p>
                        <p className="text-xs text-muted-foreground">
                          {camera.resolution} • {camera.fps} FPS
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {getCameraStatusBadge(camera.status)}
                      <p className="text-sm text-muted-foreground mt-1">Last frame: {camera.lastFrame}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detections">
          <Card>
            <CardHeader>
              <CardTitle>Detection Results</CardTitle>
              <CardDescription>Latest student detection results from cameras</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {detectionResults.map((result, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Users className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{result.studentName}</p>
                        <p className="text-sm text-muted-foreground">
                          {result.studentId} • {result.camera}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {result.confidence}% confidence • {result.timestamp}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">{getActionBadge(result.action)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
