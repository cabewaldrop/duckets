"use client"

import React, { useState } from 'react'
import { Eye, EyeOff, Plus, Upload, Download, GitBranch, Lock, AlertCircle, Check } from 'lucide-react'

interface Variable {
  key: string
  value: string
  inherited: boolean
  secret: boolean
  override?: boolean
}

export function EnvironmentVariables() {
  const [activeEnv, setActiveEnv] = useState<'development' | 'staging' | 'production'>('development')
  const [showSecrets, setShowSecrets] = useState(false)
  const [editMode, setEditMode] = useState(false)

  const variables: Variable[] = [
    { key: 'DATABASE_URL', value: 'postgresql://localhost:5432/duckets', inherited: false, secret: true },
    { key: 'REDIS_URL', value: 'redis://localhost:6379', inherited: true, secret: false },
    { key: 'AWS_REGION', value: 'us-east-1', inherited: true, secret: false },
    { key: 'API_KEY', value: 'sk_live_51KZ...', inherited: false, secret: true },
    { key: 'LOG_LEVEL', value: 'debug', inherited: false, secret: false, override: true },
    { key: 'NODE_ENV', value: activeEnv, inherited: false, secret: false },
  ]

  const environments = [
    { key: 'development', label: 'Development', count: 12 },
    { key: 'staging', label: 'Staging', count: 18 },
    { key: 'production', label: 'Production', count: 24 },
  ]

  return (
    <div className="bg-card border border-border rounded-xl">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Environment Variables</h3>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Upload className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Download className="w-4 h-4 text-muted-foreground" />
            </button>
            <button 
              onClick={() => setEditMode(!editMode)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                editMode 
                  ? 'bg-primary text-primary-foreground shadow-glow-primary' 
                  : 'bg-muted hover:bg-muted/80 text-foreground'
              }`}
            >
              {editMode ? 'Save Changes' : 'Edit'}
            </button>
          </div>
        </div>

        {/* Environment Tabs */}
        <div className="flex items-center gap-1 p-1 bg-muted/50 rounded-lg">
          {environments.map((env) => (
            <button
              key={env.key}
              onClick={() => setActiveEnv(env.key as any)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeEnv === env.key
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <span>{env.label}</span>
              <span className="ml-2 text-xs opacity-60">({env.count})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      {activeEnv === 'production' && (
        <div className="mx-6 mt-4 p-3 bg-warning/10 border border-warning/30 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-warning mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-warning font-medium">Production Environment</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Changes will affect live services. Deployment required after saving.
            </p>
          </div>
        </div>
      )}

      {/* Variables Table */}
      <div className="p-6">
        <div className="space-y-2">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            <div className="col-span-4">Key</div>
            <div className="col-span-6">Value</div>
            <div className="col-span-2 text-right">Source</div>
          </div>

          {/* Variables */}
          {variables.map((variable, index) => (
            <div 
              key={index}
              className={`group grid grid-cols-12 gap-4 px-4 py-3 rounded-lg transition-all ${
                editMode 
                  ? 'bg-muted/30 hover:bg-muted/50' 
                  : 'hover:bg-muted/30'
              }`}
            >
              {/* Key */}
              <div className="col-span-4 flex items-center gap-2">
                {variable.secret && (
                  <Lock className="w-3.5 h-3.5 text-warning" />
                )}
                <input
                  type="text"
                  value={variable.key}
                  disabled={!editMode || variable.inherited}
                  className={`flex-1 bg-transparent font-mono text-sm ${
                    editMode && !variable.inherited
                      ? 'text-foreground'
                      : 'text-foreground cursor-default'
                  } focus:outline-none`}
                />
              </div>

              {/* Value */}
              <div className="col-span-6 flex items-center gap-2">
                <input
                  type={variable.secret && !showSecrets ? 'password' : 'text'}
                  value={variable.value}
                  disabled={!editMode || variable.inherited}
                  className={`flex-1 bg-transparent font-mono text-sm ${
                    variable.secret 
                      ? 'text-warning' 
                      : variable.override 
                        ? 'text-primary' 
                        : 'text-muted-foreground'
                  } ${
                    editMode && !variable.inherited
                      ? ''
                      : 'cursor-default'
                  } focus:outline-none`}
                />
                {variable.secret && (
                  <button
                    onClick={() => setShowSecrets(!showSecrets)}
                    className="p-1 hover:bg-muted rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {showSecrets ? (
                      <EyeOff className="w-3.5 h-3.5 text-muted-foreground" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 text-muted-foreground" />
                    )}
                  </button>
                )}
              </div>

              {/* Source */}
              <div className="col-span-2 flex items-center justify-end gap-2">
                {variable.inherited ? (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted/50 rounded text-xs text-muted-foreground">
                    <GitBranch className="w-3 h-3" />
                    Base
                  </span>
                ) : variable.override ? (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                    <Check className="w-3 h-3" />
                    Override
                  </span>
                ) : (
                  <span className="text-xs text-muted-foreground">Local</span>
                )}
              </div>
            </div>
          ))}

          {/* Add Variable Button */}
          {editMode && (
            <button className="w-full px-4 py-3 border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 rounded-lg transition-all flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary">
              <Plus className="w-4 h-4" />
              Add Variable
            </button>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-muted rounded-full" />
              6 variables
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-primary rounded-full" />
              2 overrides
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-warning rounded-full" />
              2 secrets
            </span>
          </div>
          {editMode && (
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                Cancel
              </button>
              <button className="px-4 py-1.5 bg-gradient-to-r from-primary to-primary-hover text-primary-foreground rounded-lg text-sm font-medium hover:shadow-glow-primary transition-all">
                Save & Deploy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}