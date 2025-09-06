import { NextRequest, NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { clerkClient } from '@clerk/nextjs/server';

export async function GET(request: NextRequest) {
  try {
    const user = await currentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const state = searchParams.get('state');
    const installationId = searchParams.get('installation_id');
    const setupAction = searchParams.get('setup_action');

    if (!state || state !== user.id) {
      return NextResponse.json(
        { error: 'Invalid state parameter' },
        { status: 400 }
      );
    }

    if (!installationId) {
      return NextResponse.json(
        { error: 'Missing installation_id' },
        { status: 400 }
      );
    }

    const client = await clerkClient();
    await client.users.updateUserMetadata(user.id, {
      publicMetadata: {
        github_installation_id: installationId,
      },
    });

    const redirectUrl = new URL('/dashboard', request.url);
    redirectUrl.searchParams.set('github_connected', 'true');
    
    if (setupAction === 'install') {
      redirectUrl.searchParams.set('github_action', 'installed');
    } else if (setupAction === 'update') {
      redirectUrl.searchParams.set('github_action', 'updated');
    }

    return NextResponse.redirect(redirectUrl);
  } catch (error) {
    console.error('GitHub callback error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}