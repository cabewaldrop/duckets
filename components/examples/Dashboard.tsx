"use client"

import React from 'react'
import { ProjectCard } from './ProjectCard'
import { DeploymentPipeline } from './DeploymentPipeline'
import { GitHubIntegration } from '../GitHubIntegration'
import { Plus, Activity, TrendingUp, Users, Server } from 'lucide-react'

export function Dashboard() {
  const stats = [
    { label: 'Active Projects', value: '12', change: '+2', icon: Server, trend: 'up' },
    { label: 'Deployments Today', value: '34', change: '+18%', icon: Activity, trend: 'up' },
    { label: 'Team Members', value: '8', change: '0', icon: Users, trend: 'neutral' },
    { label: 'Monthly Cost', value: '$847', change: '-12%', icon: TrendingUp, trend: 'down' },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 bg-gradient-mesh opacity-30 pointer-events-none" />

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Here's what's happening with your deployments today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    stat.trend === 'up' ? 'bg-success/10 text-success' :
                    stat.trend === 'down' ? 'bg-warning/10 text-warning' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            )
          })}
        </div>

        {/* Recent Deployment */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">Recent Deployment</h2>
            <a href="#" className="text-sm text-primary hover:text-primary-hover transition-colors">
              View all deployments →
            </a>
          </div>
          <DeploymentPipeline />
        </div>

        {/* Projects Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">Your Projects</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary-hover text-primary-foreground rounded-lg text-sm font-medium hover:shadow-glow-primary transition-all">
              <Plus className="w-4 h-4" />
              New Project
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            <ProjectCard 
              name="API Backend"
              repository="duckets/api-service"
              status="running"
              environment="production"
              estimatedCost={47.50}
            />
            <ProjectCard 
              name="Web Frontend"
              repository="duckets/web-app"
              status="success"
              environment="staging"
              estimatedCost={23.00}
            />
            <ProjectCard 
              name="Worker Service"
              repository="duckets/worker"
              status="building"
              environment="development"
              estimatedCost={15.75}
            />
            <ProjectCard 
              name="Admin Dashboard"
              repository="duckets/admin"
              status="failed"
              environment="staging"
              estimatedCost={18.25}
            />
            <ProjectCard 
              name="Analytics Engine"
              repository="duckets/analytics"
              status="idle"
              environment="production"
              estimatedCost={92.00}
            />
            
            {/* Add New Project Card */}
            <div className="bg-card/50 border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 rounded-xl p-6 transition-all duration-200 cursor-pointer group">
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-12 h-12 bg-muted group-hover:bg-primary/10 rounded-lg flex items-center justify-center mb-3 transition-colors">
                  <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  Create New Project
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Deploy your next application
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}