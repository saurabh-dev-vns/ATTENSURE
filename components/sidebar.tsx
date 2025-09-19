"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, ClipboardCheck, BarChart3, Camera, Wifi, LogOut, GraduationCap } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "./auth-guard"

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const adminRoutes = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },
    {
      label: "Attendance",
      icon: ClipboardCheck,
      href: "/attendance",
    },
    {
      label: "Analytics",
      icon: BarChart3,
      href: "/analytics",
    },
    {
      label: "Users",
      icon: Users,
      href: "/users",
    },
    {
      label: "Device Health",
      icon: Wifi,
      href: "/device-health",
    },
    {
      label: "CCTV Audit",
      icon: Camera,
      href: "/cctv-audit",
    },
  ]

  const facultyRoutes = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/dashboard",
    },
    {
      label: "Attendance",
      icon: ClipboardCheck,
      href: "/attendance",
    },
    {
      label: "Analytics",
      icon: BarChart3,
      href: "/analytics",
    },
    {
      label: "Online Classes",
      icon: GraduationCap,
      href: "/classes",
    },
  ]

  const studentRoutes = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/student/dashboard",
    },
    {
      label: "Online Classes",
      icon: GraduationCap,
      href: "/student/classes",
    },
  ]

  const getRoutes = () => {
    if (user?.role === "admin") return adminRoutes
    if (user?.role === "faculty") return facultyRoutes
    return studentRoutes
  }

  const routes = getRoutes()

  return (
    <div className={cn("pb-12 min-h-screen relative", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <h2 className="text-lg font-semibold">ATTEN-SURE</h2>
          </div>
          <div className="space-y-1">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "text-sm group flex p-3 w-full justify-start font-medium cursor-pointer hover:text-primary hover:bg-primary/10 rounded-lg transition",
                  pathname === route.href ? "text-primary bg-primary/10" : "text-muted-foreground",
                )}
              >
                <div className="flex items-center flex-1">
                  <route.icon className={cn("h-5 w-5 mr-3")} />
                  {route.label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-3 right-3">
        <Button
          onClick={logout}
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-primary"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
