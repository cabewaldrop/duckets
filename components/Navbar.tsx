"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { UserButton, SignedIn, SignedOut } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Search, Bell, ChevronDown } from 'lucide-react'

export function Navbar() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push('/signup')
  }

  return (
    <header className="relative border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/duckets-logo.png" 
                alt="Duckets Logo" 
                width={36} 
                height={36}
                className="rounded-lg"
              />
              <span className="font-semibold text-lg text-foreground">Duckets</span>
            </Link>
            
            {/* Navigation - Only show when signed in */}
            <SignedIn>
              <nav className="hidden md:flex items-center gap-6">
                <Link href="/dashboard" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Projects</Link>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Activity</a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Team</a>
                <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Settings</a>
              </nav>
            </SignedIn>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <SignedOut>
              <Button onClick={handleGetStarted}>Get Started</Button>
            </SignedOut>
            
            <SignedIn>
              {/* Search */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-lg">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search projects..." 
                  className="bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none w-48"
                />
                <kbd className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">⌘K</kbd>
              </div>

              {/* Environment Switcher */}
              <button className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary border border-primary/30 rounded-lg text-sm font-medium hover:bg-primary/20 transition-all">
                Production
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {/* Notifications */}
              <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
              </button>

              {/* User Avatar */}
              <UserButton 
                appearance={{
                  elements: {
                    avatarBox: "h-8 w-8"
                  }
                }}
                afterSignOutUrl="/"
              />
            </SignedIn>
          </div>
        </div>
      </div>
    </header>
  )
}