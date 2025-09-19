import { AuthGuard } from "@/components/auth-guard"
import { Sidebar } from "@/components/sidebar"
import { CCTVAuditContent } from "@/components/cctv-audit-content"

export default function CCTVAuditPage() {
  return (
    <AuthGuard allowedRoles={["admin"]}>
      <div className="flex h-screen bg-background">
        <div className="w-64 border-r bg-card">
          <Sidebar />
        </div>
        <div className="flex-1 overflow-auto">
          <CCTVAuditContent />
        </div>
      </div>
    </AuthGuard>
  )
}
