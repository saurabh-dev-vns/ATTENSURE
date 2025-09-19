"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { toast } from "@/hooks/use-toast"
import { Search, Wifi, WifiOff, Battery, AlertTriangle, CheckCircle, RefreshCw, Settings } from "lucide-react"

interface Device {
  id: string
  name: string
  type: "ESP32" | "Raspberry Pi" | "Arduino" | "Camera"
  location: string
  status: "online" | "offline" | "warning" | "critical"
  batteryLevel: number
  signalStrength: number
  lastActive: string
  uptime: string
  temperature?: number
  firmware: string
}

export function DeviceHealthContent() {
  const [devices, setDevices] = useState<Device[]>([
    {
      id: "ESP32-LAB-101",
      name: "ESP32-Lab-101",
      type: "ESP32",
      location: "Computer Lab 1",
      status: "online",
      batteryLevel: 76,
      signalStrength: 85,
      lastActive: "2 minutes ago",
      uptime: "15 days, 3 hours",
      temperature: 42,
      firmware: "v2.1.3",
    },
    {
      id: "ESP32-LAB-102",
      name: "ESP32-Lab-102",
      type: "ESP32",
      location: "Computer Lab 1",
      status: "online",
      batteryLevel: 68,
      signalStrength: 78,
      lastActive: "5 minutes ago",
      uptime: "12 days, 8 hours",
      temperature: 38,
      firmware: "v2.1.3",
    },
    {
      id: "ESP32-LAB-103",
      name: "ESP32-Lab-103",
      type: "ESP32",
      location: "Computer Lab 2",
      status: "warning",
      batteryLevel: 54,
      signalStrength: 45,
      lastActive: "10 minutes ago",
      uptime: "8 days, 12 hours",
      temperature: 51,
      firmware: "v2.0.8",
    },
    {
      id: "ESP32-LAB-104",
      name: "ESP32-Lab-104",
      type: "ESP32",
      location: "Computer Lab 2",
      status: "critical",
      batteryLevel: 15,
      signalStrength: 20,
      lastActive: "15 minutes ago",
      uptime: "2 days, 4 hours",
      temperature: 65,
      firmware: "v1.9.2",
    },
    {
      id: "RPI-MAIN-001",
      name: "RPI-Main-001",
      type: "Raspberry Pi",
      location: "Main Server Room",
      status: "online",
      batteryLevel: 100,
      signalStrength: 95,
      lastActive: "1 minute ago",
      uptime: "45 days, 12 hours",
      temperature: 35,
      firmware: "v3.2.1",
    },
    {
      id: "CAM-ENTRY-001",
      name: "CAM-Entry-001",
      type: "Camera",
      location: "Main Entrance",
      status: "offline",
      batteryLevel: 0,
      signalStrength: 0,
      lastActive: "2 hours ago",
      uptime: "0 minutes",
      firmware: "v1.5.4",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || device.status === statusFilter
    const matchesLocation = locationFilter === "all" || device.location === locationFilter
    const matchesType = typeFilter === "all" || device.type === typeFilter

    return matchesSearch && matchesStatus && matchesLocation && matchesType
  })

  const refreshDevices = async () => {
    setIsRefreshing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Simulate some status changes
    setDevices((prev) =>
      prev.map((device) => ({
        ...device,
        lastActive: Math.random() > 0.5 ? "Just now" : device.lastActive,
        batteryLevel: Math.max(0, device.batteryLevel + (Math.random() - 0.5) * 10),
        signalStrength: Math.max(0, Math.min(100, device.signalStrength + (Math.random() - 0.5) * 20)),
      })),
    )

    setIsRefreshing(false)
    toast({
      title: "Devices Refreshed",
      description: "Device status has been updated",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Online</Badge>
      case "offline":
        return <Badge variant="destructive">Offline</Badge>
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Warning</Badge>
      case "critical":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Critical</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "offline":
        return <WifiOff className="h-4 w-4 text-red-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Wifi className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getBatteryColor = (level: number) => {
    if (level > 50) return "text-green-600"
    if (level > 20) return "text-yellow-600"
    return "text-red-600"
  }

  const getSignalBars = (strength: number) => {
    const bars = Math.ceil(strength / 25)
    return Array.from({ length: 4 }, (_, i) => (
      <div key={i} className={`w-1 h-3 ${i < bars ? "bg-primary" : "bg-muted"} rounded-sm`} />
    ))
  }

  const onlineDevices = devices.filter((d) => d.status === "online").length
  const offlineDevices = devices.filter((d) => d.status === "offline").length
  const warningDevices = devices.filter((d) => d.status === "warning").length
  const criticalDevices = devices.filter((d) => d.status === "critical").length

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Device Health Monitor</h1>
          <p className="text-muted-foreground">Monitor IoT devices and their connectivity status</p>
        </div>
        <Button onClick={refreshDevices} disabled={isRefreshing}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          {isRefreshing ? "Refreshing..." : "Refresh"}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Devices</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{onlineDevices}</div>
            <p className="text-xs text-muted-foreground">
              {((onlineDevices / devices.length) * 100).toFixed(1)}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warning</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{warningDevices}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalDevices}</div>
            <p className="text-xs text-muted-foreground">Immediate action required</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offline</CardTitle>
            <WifiOff className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{offlineDevices}</div>
            <p className="text-xs text-muted-foreground">Not responding</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      {(criticalDevices > 0 || warningDevices > 0) && (
        <div className="space-y-3">
          {criticalDevices > 0 && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <span className="font-medium text-red-800">Critical Alert</span>
                </div>
                <p className="text-sm text-red-700 mt-1">
                  {criticalDevices} device{criticalDevices > 1 ? "s" : ""} require immediate attention due to low
                  battery or connectivity issues.
                </p>
              </CardContent>
            </Card>
          )}
          {warningDevices > 0 && (
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600" />
                  <span className="font-medium text-yellow-800">Warning</span>
                </div>
                <p className="text-sm text-yellow-700 mt-1">
                  {warningDevices} device{warningDevices > 1 ? "s" : ""} showing warning signs. Monitor closely.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Device Status</CardTitle>
          <CardDescription>Filter and search connected devices</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search devices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="ESP32">ESP32</SelectItem>
                <SelectItem value="Raspberry Pi">Raspberry Pi</SelectItem>
                <SelectItem value="Arduino">Arduino</SelectItem>
                <SelectItem value="Camera">Camera</SelectItem>
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Computer Lab 1">Computer Lab 1</SelectItem>
                <SelectItem value="Computer Lab 2">Computer Lab 2</SelectItem>
                <SelectItem value="Main Server Room">Main Server Room</SelectItem>
                <SelectItem value="Main Entrance">Main Entrance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Devices Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Battery</TableHead>
                <TableHead>Signal</TableHead>
                <TableHead>Temperature</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Uptime</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDevices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(device.status)}
                      <div>
                        <p className="font-medium">{device.name}</p>
                        <p className="text-xs text-muted-foreground">v{device.firmware}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{device.type}</TableCell>
                  <TableCell>{device.location}</TableCell>
                  <TableCell>{getStatusBadge(device.status)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Battery className={`h-4 w-4 ${getBatteryColor(device.batteryLevel)}`} />
                      <span className={`text-sm ${getBatteryColor(device.batteryLevel)}`}>{device.batteryLevel}%</span>
                    </div>
                    <Progress value={device.batteryLevel} className="w-16 mt-1" />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">{getSignalBars(device.signalStrength)}</div>
                      <span className="text-sm">{device.signalStrength}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {device.temperature ? (
                      <span
                        className={`text-sm ${device.temperature > 60 ? "text-red-600" : device.temperature > 45 ? "text-yellow-600" : "text-green-600"}`}
                      >
                        {device.temperature}°C
                      </span>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell>{device.lastActive}</TableCell>
                  <TableCell>{device.uptime}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" className="h-8 px-2 bg-transparent">
                      <Settings className="h-3 w-3" />
                    </Button>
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
