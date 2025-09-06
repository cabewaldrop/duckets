"use client"

import React from 'react'
import { 
  Rocket, Download, Settings, AlertCircle, CheckCircle, 
  XCircle, Info, ChevronRight, Copy, ExternalLink,
  Github, Moon, Sun, Zap, Shield, Database
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function ComponentShowcase() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gradient">Duckets Component Showcase</h1>
          <p className="text-muted-foreground text-lg">Strapi-inspired design system with purple elegance</p>
        </div>

        {/* Buttons Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Buttons (shadcn/ui)</h2>
          
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Primary Buttons */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Primary Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button>
                    <Rocket className="w-4 h-4 mr-2" />
                    Deploy Now
                  </Button>
                  <Button variant="default" size="lg">
                    Create Project
                  </Button>
                  <Button className="bg-gradient-to-r from-primary via-secondary to-primary bg-size-200">
                    Gradient Animation
                  </Button>
                </div>
              </div>

              {/* Secondary Buttons */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Secondary Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary">
                    <Github className="w-4 h-4 mr-2" />
                    Connect GitHub
                  </Button>
                  <Button variant="secondary">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                  <Button variant="outline">
                    View Documentation
                  </Button>
                </div>
              </div>

              {/* Destructive & Warning */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">State Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button className="bg-success hover:bg-success/90">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                  <Button className="bg-warning hover:bg-warning/90 text-warning-foreground">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Warning
                  </Button>
                  <Button variant="destructive">
                    <XCircle className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>

              {/* Icon Buttons */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Icon Buttons</h3>
                <div className="flex flex-wrap gap-3">
                  <Button size="icon">
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="secondary" size="icon">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Moon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Badges & Status Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Badges & Status Indicators</h2>
          
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Status Badges */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Deployment Status</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-status-idle/10 text-status-idle border border-status-idle/30 rounded-full text-xs font-medium">
                    <span className="w-2 h-2 bg-status-idle rounded-full" />
                    Idle
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-status-building/10 text-status-building border border-status-building/30 rounded-full text-xs font-medium animate-pulse">
                    <span className="w-2 h-2 bg-status-building rounded-full animate-pulse" />
                    Building
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-status-running/10 text-status-running border border-status-running/30 rounded-full text-xs font-medium shadow-glow-primary">
                    <span className="w-2 h-2 bg-status-running rounded-full" />
                    Running
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-status-success/10 text-status-success border border-status-success/30 rounded-full text-xs font-medium">
                    <span className="w-2 h-2 bg-status-success rounded-full" />
                    Success
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-status-failed/10 text-status-failed border border-status-failed/30 rounded-full text-xs font-medium">
                    <span className="w-2 h-2 bg-status-failed rounded-full" />
                    Failed
                  </span>
                </div>
              </div>

              {/* Environment Badges */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Environments</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-muted text-muted-foreground rounded-lg text-xs font-medium">
                    Development
                  </span>
                  <span className="px-3 py-1 bg-warning/10 text-warning border border-warning/30 rounded-lg text-xs font-medium">
                    Staging
                  </span>
                  <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/30 rounded-lg text-xs font-medium">
                    Production
                  </span>
                </div>
              </div>

              {/* Feature Badges */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Features</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary border border-primary/30 rounded-lg text-sm font-medium">
                    <Zap className="w-3.5 h-3.5" />
                    Fast Deploy
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-success/10 text-success border border-success/30 rounded-lg text-sm font-medium">
                    <Shield className="w-3.5 h-3.5" />
                    SSL Enabled
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary/10 text-secondary border border-secondary/30 rounded-lg text-sm font-medium">
                    <Database className="w-3.5 h-3.5" />
                    Auto Scaling
                  </span>
                </div>
              </div>
              
              {/* shadcn Badges */}
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3">shadcn Badges</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                  <Badge className="bg-gradient-to-r from-primary to-secondary">Gradient</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cards Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Cards & Containers</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Basic Card */}
            <Card className="hover:border-primary/30 transition-all">
              <CardHeader>
                <CardTitle>Basic Card</CardTitle>
                <CardDescription>
                  Simple card with hover effect and border transition.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Gradient Border Card */}
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-10" />
              <CardHeader className="relative">
                <CardTitle>Gradient Border</CardTitle>
                <CardDescription>
                  Card with gradient border effect for emphasis.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Glass Card */}
            <Card className="bg-card/50 backdrop-blur-md">
              <CardHeader>
                <CardTitle>Glass Effect</CardTitle>
                <CardDescription>
                  Glassmorphism with backdrop blur effect.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Alerts Section */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Alerts & Notifications</h2>
          
          <div className="space-y-3">
            {/* Info Alert */}
            <div className="flex items-start gap-3 p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
              <Info className="w-5 h-5 text-secondary mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground">Information</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Your deployment will be available at the custom domain after DNS propagation.
                </p>
              </div>
            </div>

            {/* Success Alert */}
            <div className="flex items-start gap-3 p-4 bg-success/10 border border-success/30 rounded-lg">
              <CheckCircle className="w-5 h-5 text-success mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground">Deployment Successful</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Your application has been deployed to production successfully.
                </p>
              </div>
            </div>

            {/* Warning Alert */}
            <div className="flex items-start gap-3 p-4 bg-warning/10 border border-warning/30 rounded-lg">
              <AlertCircle className="w-5 h-5 text-warning mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground">Resource Warning</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Your monthly usage is approaching the allocated limits.
                </p>
              </div>
            </div>

            {/* Error Alert */}
            <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/30 rounded-lg">
              <XCircle className="w-5 h-5 text-destructive mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-foreground">Build Failed</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  The deployment failed due to missing environment variables.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form Elements with Tabs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Form Elements</h2>
          
          <Tabs defaultValue="inputs" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="inputs">Input Fields</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="inputs">
              <Card>
                <CardHeader>
                  <CardTitle>Project Configuration</CardTitle>
                  <CardDescription>Configure your project deployment settings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Text Input */}
                    <div className="space-y-2">
                      <Label htmlFor="project-name">Project Name</Label>
                      <Input
                        id="project-name"
                        type="text"
                        placeholder="my-awesome-project"
                      />
                    </div>

                    {/* Select */}
                    <div className="space-y-2">
                      <Label htmlFor="region">Region</Label>
                      <Select>
                        <SelectTrigger id="region">
                          <SelectValue placeholder="Select a region" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="us-east-1">US East (N. Virginia)</SelectItem>
                          <SelectItem value="eu-west-1">EU West (Ireland)</SelectItem>
                          <SelectItem value="ap-southeast-1">Asia Pacific (Singapore)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Textarea */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <textarea
                      id="description"
                      placeholder="Describe your project..."
                      rows={3}
                      className="w-full px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Settings</CardTitle>
                  <CardDescription>Configure advanced deployment options</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary rounded border-input focus:ring-primary/20" />
                      <span className="text-sm text-foreground">Enable auto-scaling</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary rounded border-input focus:ring-primary/20" />
                      <span className="text-sm text-foreground">SSL certificate</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-primary rounded border-input focus:ring-primary/20" />
                      <span className="text-sm text-foreground">Enable CDN</span>
                    </label>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Colors Palette */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Color Palette</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="h-24 bg-primary rounded-lg shadow-glow-primary" />
              <p className="text-sm font-medium">Primary</p>
              <p className="text-xs text-muted-foreground font-mono">#8e44ec</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-secondary rounded-lg" />
              <p className="text-sm font-medium">Secondary</p>
              <p className="text-xs text-muted-foreground font-mono">#4945ff</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-success rounded-lg" />
              <p className="text-sm font-medium">Success</p>
              <p className="text-xs text-muted-foreground font-mono">#22c55e</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-warning rounded-lg" />
              <p className="text-sm font-medium">Warning</p>
              <p className="text-xs text-muted-foreground font-mono">#f59e0b</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-destructive rounded-lg" />
              <p className="text-sm font-medium">Destructive</p>
              <p className="text-xs text-muted-foreground font-mono">#dc2626</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-muted rounded-lg" />
              <p className="text-sm font-medium">Muted</p>
              <p className="text-xs text-muted-foreground font-mono">#212836</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-card border border-border rounded-lg" />
              <p className="text-sm font-medium">Card</p>
              <p className="text-xs text-muted-foreground font-mono">#161b26</p>
            </div>
            <div className="space-y-2">
              <div className="h-24 bg-gradient-to-r from-primary to-secondary rounded-lg" />
              <p className="text-sm font-medium">Gradient</p>
              <p className="text-xs text-muted-foreground font-mono">Purple→Blue</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}