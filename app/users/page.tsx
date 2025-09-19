import { AuthGuard } from "@/components/auth-guard"
import { Sidebar } from "@/components/sidebar"
import { UserManagementContent } from "@/components/user-management-content"

export default function UsersPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <div className="flex h-screen bg-background">
        <div className="w-64 border-r bg-card">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-auto">
          <UserManagementContent />
        </div>
      </div>
    </AuthGuard>
  )
}
