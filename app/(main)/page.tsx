import { Hero } from "@/components/Hero"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero
        headline={
          <>
            Tired of cobbling together{" "}
            <span className="text-duckets-purple">Terraform</span>,{" "}
            <span className="text-duckets-purple">GitHub Actions</span>, and{" "}
            <span className="text-duckets-purple">task definitions</span>{" "}
            to deploy in ECS?
          </>
        }
        subheadline="Get the ease of Vercel inside AWS's reliable ecosystem"
        ctaText="Get Started"
        ctaLink="/signup"
      />
    </main>
  )
}