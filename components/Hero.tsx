import { Button } from "@/components/ui/button"
import Link from "next/link"

interface HeroProps {
  headline: React.ReactNode
  subheadline: string
  ctaText: string
  ctaLink: string
}

export function Hero({ headline, subheadline, ctaText, ctaLink }: HeroProps) {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-4xl lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              {headline}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
              {subheadline}
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Link 
                href={ctaLink} 
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-10 px-8 bg-primary text-primary-foreground shadow hover:bg-primary/90 hover:text-duckets-purple"
                style={{ textDecoration: 'none' }}
              >
                {ctaText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
