"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-800/50 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 no-underline hover:no-underline">
              {/* Logo Icon */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-duckets-purple to-duckets-purple-dark flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div className="text-2xl font-bold text-duckets-purple hover:text-duckets-purple-light transition-colors">
                Duckets
              </div>
            </Link>

            {/* Main Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Products
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48 bg-black/95 border-gray-800">
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/products/deploy">Deploy</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/products/preview">Preview Environments</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/products/ci-cd">CI/CD</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Solutions
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48 bg-black/95 border-gray-800">
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/solutions/startups">Startups</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/solutions/enterprise">Enterprise</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/solutions/agencies">Agencies</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Resources
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48 bg-black/95 border-gray-800">
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/docs">Documentation</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/guides">Guides</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/blog">Blog</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-800/50">
                    <Link href="/changelog">Changelog</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link 
                href="/enterprise" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Enterprise
              </Link>

              <Link 
                href="/docs" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Docs
              </Link>

              <Link 
                href="/pricing" 
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
            </nav>
          </div>

          {/* Right side - Auth buttons */}
          <div className="flex items-center gap-4">
            <Link
              href="/signin"
              className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Log In
            </Link>
            <Link href="/contact">
              <Button 
                variant="ghost" 
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                Contact
              </Button>
            </Link>
            <Link href="/signup">
              <Button 
                size="sm"
                className="bg-white text-black hover:bg-gray-200"
              >
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}