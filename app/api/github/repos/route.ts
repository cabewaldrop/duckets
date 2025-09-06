import { NextRequest, NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { Octokit } from 'octokit';
import { createAppAuth } from '@octokit/auth-app';

export async function GET(request: NextRequest) {
  try {
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const githubInstallationId = user.publicMetadata?.github_installation_id as string | undefined;
    
    if (!githubInstallationId) {
      return NextResponse.json(
        { error: 'GitHub App not installed' },
        { status: 400 }
      );
    }

    const appId = process.env.GITHUB_APP_ID;
    const privateKey = process.env.GITHUB_APP_PRIVATE_KEY;
    
    if (!appId || !privateKey) {
      console.error('Missing GitHub App configuration');
      return NextResponse.json(
        { error: 'GitHub App configuration missing' },
        { status: 500 }
      );
    }

    const auth = createAppAuth({
      appId,
      privateKey,
      installationId: parseInt(githubInstallationId),
    });

    const installationAuth = await auth({ type: 'installation' });

    const octokit = new Octokit({
      auth: installationAuth.token,
    });

    const response = await octokit.rest.apps.listReposAccessibleToInstallation({
      per_page: 100,
    });

    const repositories = response.data.repositories.map((repo) => ({
      id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      description: repo.description,
      html_url: repo.html_url,
      private: repo.private,
      language: repo.language,
      default_branch: repo.default_branch,
      created_at: repo.created_at,
      updated_at: repo.updated_at,
      pushed_at: repo.pushed_at,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
    }));

    return NextResponse.json({ repositories });
  } catch (error) {
    console.error('Error fetching repositories:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch repositories' },
      { status: 500 }
    );
  }
}