import { AuthGuard } from "@/components/auth-guard"
import { StudentOnlineClasses } from "@/components/student-online-classes"

export default function StudentOnlineClassesPage() {
  return (
    <AuthGuard allowedRoles={["student"]}>
      <StudentOnlineClasses />
    </AuthGuard>
  )
}
