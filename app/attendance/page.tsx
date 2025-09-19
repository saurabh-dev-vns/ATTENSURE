import { AuthGuard } from "@/components/auth-guard"
import { Sidebar } from "@/components/sidebar"
import { AttendanceContent } from "@/components/attendance-content"

export default function AttendancePage() {
  return (
    <AuthGuard allowedRoles={["admin", "faculty"]}>
      <div className="flex h-screen bg-background">
        <div className="w-64 border-r bg-card">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-auto">
          <AttendanceContent />
        </div>
      </div>
    </AuthGuard>
  )
}
