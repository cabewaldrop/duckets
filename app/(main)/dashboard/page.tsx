import { Dashboard } from "@/components/examples/Dashboard"
import { GitHubIntegration } from "@/components/GitHubIntegration"

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      <GitHubIntegration />
      <Dashboard />
    </div>
  )
}
