import { Card } from "@/components/ui/card"
import { GitBranch, Eye } from "lucide-react"

export function FeatureCards() {
  return (
    <section className="relative py-12 px-6 lg:px-8 -mt-32 lg:-mt-40">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Git-connected Deploys Card */}
          <Card className="relative overflow-hidden bg-black/40 backdrop-blur-sm border-gray-800/50 p-8 lg:p-10">
            <div className="flex items-center gap-2 text-gray-400 mb-4">
              <GitBranch className="h-5 w-5" />
              <span className="text-sm">Git-connected Deploys</span>
            </div>
            
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              From localhost to https, in seconds.
            </h3>
            <p className="text-gray-400 text-lg mb-8">
              Deploy from Git or your CLI.
            </p>

            {/* Terminal Window */}
            <div className="rounded-lg bg-gray-900 border border-gray-800 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
              </div>
              <div className="p-4 font-mono text-sm">
                <div className="text-gray-300">
                  <span className="text-gray-500">$</span> duckets deploy
                </div>
                <div className="text-gray-500 mt-2">
                  <div>Analyzing project structure...</div>
                  <div>Building container image...</div>
                  <div>Pushing to ECR: <span className="text-green-400">100%</span> (1/1), done.</div>
                  <div>Deploying to ECS: <span className="text-green-400">100%</span> (1/1), 45 seconds</div>
                  <div className="mt-2">Total 1 (delta 0), reused 0 (delta 0)</div>
                  <div className="mt-2">
                    <span className="text-green-400">✓</span> Deployment successful
                  </div>
                  <div className="text-blue-400">
                    https://app-staging.duckets.dev
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Collaborative Pre-production Card */}
          <Card className="relative overflow-hidden bg-black/40 backdrop-blur-sm border-gray-800/50 p-8 lg:p-10">
            <div className="flex items-center gap-2 text-gray-400 mb-4">
              <Eye className="h-5 w-5" />
              <span className="text-sm">Collaborative Pre-production</span>
            </div>
            
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
              Every PR gets a preview.
            </h3>
            <p className="text-gray-400 text-lg mb-8">
              Chat with your team on real, production-grade infrastructure, not just designs.
            </p>

            {/* Chat Interface Mockup */}
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold">
                  P
                </div>
                <div className="flex-1">
                  <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
                    <p className="text-gray-300 text-sm">
                      Swapped out the button for some variants we needed.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <span className="text-blue-400">Pranathi</span>
                    <span>How about this instead?</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-semibold">
                  R
                </div>
                <div className="flex-1">
                  <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
                    <p className="text-gray-300 text-sm">
                      I like it. Does this work with the brand tweaks @mamuso?
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                    <span className="text-red-400">Rauno</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 justify-end">
                <div className="flex-1 max-w-xs">
                  <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
                    <p className="text-gray-300 text-sm">
                      This looks great! 👍
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2 mt-2 text-xs text-gray-500">
                    <span>You</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-sm font-semibold">
                  Y
                </div>
              </div>
            </div>

            {/* Preview URL */}
            <div className="mt-6 p-3 bg-gray-900 rounded-lg border border-gray-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400"></div>
                  <span className="text-sm text-gray-400">Preview Environment Ready</span>
                </div>
                <a href="#" className="text-duckets-purple text-sm hover:underline">
                  pr-42.preview.duckets.dev →
                </a>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}