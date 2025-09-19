import { AuthGuard } from "@/components/auth-guard"
import { Sidebar } from "@/components/sidebar"
import { DeviceHealthContent } from "@/components/device-health-content"

export default function DeviceHealthPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <div className="flex h-screen bg-background">
        <div className="w-64 border-r bg-card">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-auto">
          <DeviceHealthContent />
        </div>
      </div>
    </AuthGuard>
  )
}
