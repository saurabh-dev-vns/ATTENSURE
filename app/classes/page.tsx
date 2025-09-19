import { AuthGuard } from "@/components/auth-guard"
import { Sidebar } from "@/components/sidebar"
import { OnlineClassesContent } from "@/components/online-classes-content"

export default function OnlineClassesPage() {
  return (
    <AuthGuard allowedRoles={["faculty"]}>
      <div className="flex h-screen bg-background">
        <div className="w-64 border-r bg-card">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-auto">
          <OnlineClassesContent />
        </div>
      </div>
    </AuthGuard>
  )
}
