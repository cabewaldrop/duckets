'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Github, ExternalLink, GitBranch, Star, GitFork, Lock, Unlock } from 'lucide-react';

interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  private: boolean;
  language: string | null;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  stargazers_count: number;
  forks_count: number;
}

export function GitHubIntegration() {
  const { user, isLoaded } = useUser();
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const githubAppSlug = process.env.NEXT_PUBLIC_GITHUB_APP_SLUG;
  const isGitHubConnected = user?.publicMetadata?.github_installation_id;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('github_connected') === 'true') {
      setShowSuccess(true);
      const action = params.get('github_action');
      if (action === 'installed') {
        setError(null);
      }
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
      
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, []);

  const handleInstallGitHub = () => {
    if (!user || !githubAppSlug) {
      setError('Configuration error: GitHub App slug not found');
      return;
    }

    const installUrl = `https://github.com/apps/${githubAppSlug}/installations/new?state=${user.id}`;
    window.location.href = installUrl;
  };

  const fetchRepositories = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/github/repos');
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch repositories');
      }
      
      const data = await response.json();
      setRepositories(data.repositories);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64 mt-2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-10 w-32" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Github className="h-5 w-5" />
            GitHub Integration
          </CardTitle>
          <CardDescription>
            Connect your GitHub account to access and manage your repositories
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {showSuccess && (
            <div className="bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 p-3 rounded-md">
              GitHub App successfully connected!
            </div>
          )}
          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 p-3 rounded-md">
              {error}
            </div>
          )}

          {!isGitHubConnected ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Install our GitHub App to grant access to your repositories. You can configure
                which repositories the app can access during installation.
              </p>
              <Button onClick={handleInstallGitHub} className="gap-2">
                <Github className="h-4 w-4" />
                Install GitHub App
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-muted-foreground">GitHub App connected</span>
                </div>
                <Button 
                  onClick={fetchRepositories} 
                  disabled={loading}
                  variant="outline"
                  size="sm"
                >
                  {loading ? 'Fetching...' : 'Fetch Repositories'}
                </Button>
              </div>

              {repositories.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-muted-foreground">
                    Accessible Repositories ({repositories.length})
                  </h3>
                  <div className="grid gap-3">
                    {repositories.map((repo) => (
                      <Card key={repo.id} className="overflow-hidden">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-sm">
                                  {repo.name}
                                </h4>
                                <Badge variant={repo.private ? "secondary" : "outline"} className="gap-1">
                                  {repo.private ? (
                                    <>
                                      <Lock className="h-2.5 w-2.5" />
                                      Private
                                    </>
                                  ) : (
                                    <>
                                      <Unlock className="h-2.5 w-2.5" />
                                      Public
                                    </>
                                  )}
                                </Badge>
                                {repo.language && (
                                  <Badge variant="outline" className="text-xs">
                                    {repo.language}
                                  </Badge>
                                )}
                              </div>
                              
                              {repo.description && (
                                <p className="text-xs text-muted-foreground line-clamp-2">
                                  {repo.description}
                                </p>
                              )}
                              
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <GitBranch className="h-3 w-3" />
                                  {repo.default_branch}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Star className="h-3 w-3" />
                                  {repo.stargazers_count}
                                </span>
                                <span className="flex items-center gap-1">
                                  <GitFork className="h-3 w-3" />
                                  {repo.forks_count}
                                </span>
                              </div>
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="sm"
                              asChild
                            >
                              <a
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="gap-1"
                              >
                                <ExternalLink className="h-3 w-3" />
                                View
                              </a>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {loading && (
                <div className="space-y-3">
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}