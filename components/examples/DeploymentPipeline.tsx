"use client"

import React from 'react'
import { GitCommit, Package, TestTube, Upload, Rocket, CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react'

interface StageStatus {
  name: string
  status: 'pending' | 'running' | 'success' | 'failed' | 'skipped'
  duration?: string
  icon: React.ReactNode
}

export function DeploymentPipeline() {
  const stages: StageStatus[] = [
    {
      name: 'Source',
      status: 'success',
      duration: '2s',
      icon: <GitCommit className="w-4 h-4" />
    },
    {
      name: 'Build',
      status: 'success',
      duration: '1m 34s',
      icon: <Package className="w-4 h-4" />
    },
    {
      name: 'Test',
      status: 'running',
      duration: '45s',
      icon: <TestTube className="w-4 h-4" />
    },
    {
      name: 'Push',
      status: 'pending',
      icon: <Upload className="w-4 h-4" />
    },
    {
      name: 'Deploy',
      status: 'pending',
      icon: <Rocket className="w-4 h-4" />
    }
  ]

  const getStageStyles = (status: string) => {
    switch (status) {
      case 'success':
        return {
          container: 'bg-success/10 border-success/30 text-success',
          icon: 'text-success',
          connector: 'bg-success'
        }
      case 'running':
        return {
          container: 'bg-primary/10 border-primary/30 text-primary animate-pulse shadow-glow-primary',
          icon: 'text-primary',
          connector: 'bg-gradient-to-r from-primary to-secondary animate-pulse'
        }
      case 'failed':
        return {
          container: 'bg-destructive/10 border-destructive/30 text-destructive',
          icon: 'text-destructive',
          connector: 'bg-destructive'
        }
      case 'skipped':
        return {
          container: 'bg-muted border-muted-foreground/20 text-muted-foreground opacity-50',
          icon: 'text-muted-foreground',
          connector: 'bg-muted-foreground/30'
        }
      default:
        return {
          container: 'bg-muted/50 border-border text-muted-foreground',
          icon: 'text-muted-foreground',
          connector: 'bg-border'
        }
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success" />
      case 'running':
        return <Loader2 className="w-4 h-4 text-primary animate-spin" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-destructive" />
      case 'pending':
        return <Clock className="w-4 h-4 text-muted-foreground" />
      default:
        return null
    }
  }

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Deployment #247</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Commit: <span className="font-mono text-xs">feat: add user authentication</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Total: 2m 21s</span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary border border-primary/30 rounded-full text-xs font-medium animate-pulse">
            <Loader2 className="w-3 h-3 animate-spin" />
            Running
          </span>
        </div>
      </div>

      {/* Pipeline Stages */}
      <div className="relative">
        <div className="flex items-center justify-between">
          {stages.map((stage, index) => {
            const styles = getStageStyles(stage.status)
            const isLast = index === stages.length - 1

            return (
              <div key={stage.name} className="flex-1 relative">
                {/* Connector Line */}
                {!isLast && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 -translate-y-1/2">
                    <div className={`h-full ${
                      stage.status === 'success' ? styles.connector :
                      stage.status === 'running' ? 'bg-gradient-to-r from-success via-primary to-transparent animate-pulse' :
                      'bg-border'
                    }`} />
                  </div>
                )}

                {/* Stage Node */}
                <div className="relative flex flex-col items-center">
                  <div className={`relative z-10 w-16 h-16 rounded-xl border-2 ${styles.container} 
                    flex items-center justify-center transition-all duration-300`}>
                    <div className={styles.icon}>
                      {stage.icon}
                    </div>
                    {stage.status === 'running' && (
                      <div className="absolute inset-0 rounded-xl bg-primary/20 animate-ping" />
                    )}
                  </div>
                  
                  {/* Stage Info */}
                  <div className="mt-3 text-center">
                    <p className="text-sm font-medium text-foreground">{stage.name}</p>
                    {stage.duration && (
                      <p className="text-xs text-muted-foreground mt-0.5">{stage.duration}</p>
                    )}
                  </div>

                  {/* Status Icon */}
                  <div className="absolute -top-2 -right-2">
                    {getStatusIcon(stage.status)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-8 bg-muted/30 rounded-full h-2 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-success via-primary to-primary rounded-full transition-all duration-500"
          style={{ width: '60%' }} />
      </div>

      {/* Current Stage Details */}
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-sm font-medium text-foreground flex items-center gap-2">
              <TestTube className="w-4 h-4 text-primary" />
              Running Tests
            </h4>
            <p className="text-xs text-muted-foreground mt-1">Executing unit and integration tests...</p>
          </div>
          <span className="text-xs text-primary font-mono">45s elapsed</span>
        </div>
        
        {/* Mini Log Preview */}
        <div className="mt-3 p-2 bg-background/50 rounded border border-border">
          <pre className="text-xs font-mono text-muted-foreground">
            <span className="text-success">✓</span> Auth service tests (24 passed)
            <span className="text-success">✓</span> User model tests (12 passed)
            <span className="text-primary animate-pulse">→</span> API endpoint tests (running...)
          </pre>
        </div>
      </div>
    </div>
  )
}