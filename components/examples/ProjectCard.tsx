"use client"

import React from 'react'
import { GitBranch, Globe, Clock, DollarSign, Activity, MoreVertical, Rocket } from 'lucide-react'

interface ProjectCardProps {
  name: string
  repository: string
  branch: string
  status: 'idle' | 'building' | 'running' | 'success' | 'failed'
  lastDeployment: string
  environment: 'development' | 'staging' | 'production'
  estimatedCost: number
  url?: string
}

export function ProjectCard({
  name = "API Backend",
  repository = "duckets/api-service",
  branch = "main",
  status = "running",
  lastDeployment = "2 hours ago",
  environment = "production",
  estimatedCost = 47.50,
  url = "api.duckets.app"
}: Partial<ProjectCardProps>) {
  const statusConfig = {
    idle: {
      label: 'Idle',
      className: 'bg-status-idle/10 text-status-idle border-status-idle/30',
      icon: '○'
    },
    building: {
      label: 'Building',
      className: 'bg-status-building/10 text-status-building border-status-building/30 animate-pulse',
      icon: '◐'
    },
    running: {
      label: 'Running',
      className: 'bg-status-running/10 text-status-running border-status-running/30 shadow-glow-primary',
      icon: '●'
    },
    success: {
      label: 'Deployed',
      className: 'bg-status-success/10 text-status-success border-status-success/30',
      icon: '✓'
    },
    failed: {
      label: 'Failed',
      className: 'bg-status-failed/10 text-status-failed border-status-failed/30',
      icon: '✕'
    }
  }

  const envConfig = {
    development: { label: 'Dev', className: 'bg-muted text-muted-foreground' },
    staging: { label: 'Staging', className: 'bg-warning/10 text-warning border border-warning/30' },
    production: { label: 'Prod', className: 'bg-primary/10 text-primary border border-primary/30' }
  }

  const currentStatus = statusConfig[status]
  const currentEnv = envConfig[environment]

  return (
    <div className="group relative bg-card hover:bg-card-hover border border-border hover:border-primary/30 rounded-xl p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
      {/* Status indicator line */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-xl ${
        status === 'running' ? 'bg-gradient-to-r from-primary to-secondary animate-pulse' :
        status === 'success' ? 'bg-success' :
        status === 'failed' ? 'bg-destructive' :
        status === 'building' ? 'bg-status-building' :
        'bg-muted'
      }`} />

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">{name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <GitBranch className="w-3.5 h-3.5" />
            <span className="font-mono text-xs">{repository}</span>
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-muted rounded-lg">
          <MoreVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Status and Environment */}
      <div className="flex items-center gap-2 mb-4">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${currentStatus.className}`}>
          <span className="text-xs">{currentStatus.icon}</span>
          {currentStatus.label}
        </span>
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${currentEnv.className}`}>
          {currentEnv.label}
        </span>
        <span className="text-xs text-muted-foreground flex items-center gap-1 ml-auto">
          <Clock className="w-3 h-3" />
          {lastDeployment}
        </span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-muted/50 rounded-lg px-3 py-2">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">Health</span>
          </div>
          <p className="text-sm font-medium mt-1">99.9%</p>
        </div>
        <div className="bg-muted/50 rounded-lg px-3 py-2">
          <div className="flex items-center gap-2">
            <DollarSign className="w-3.5 h-3.5 text-warning" />
            <span className="text-xs text-muted-foreground">Est. Cost</span>
          </div>
          <p className="text-sm font-medium mt-1">${estimatedCost}/mo</p>
        </div>
      </div>

      {/* URL */}
      {url && (
        <div className="flex items-center gap-2 pb-4 border-b border-border">
          <Globe className="w-3.5 h-3.5 text-muted-foreground" />
          <a href={`https://${url}`} className="text-sm text-primary hover:text-primary-hover font-mono">
            {url}
          </a>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 mt-4">
        <button className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-glow-primary flex items-center justify-center gap-2">
          <Rocket className="w-3.5 h-3.5" />
          Deploy
        </button>
        <button className="flex-1 bg-muted hover:bg-muted/80 text-foreground px-3 py-2 rounded-lg text-sm font-medium transition-all">
          View Logs
        </button>
      </div>
    </div>
  )
}