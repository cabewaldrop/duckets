# GitHub OAuth Implementation Plan (NextAuth + Clerk + Convex)

## Architecture Overview

We'll use a hybrid approach:
- **Clerk**: Primary authentication (user signup/login)
- **NextAuth**: GitHub OAuth only (for repository access)
- **Convex**: Real-time database for storing GitHub tokens and repository data
- **Link**: Store GitHub tokens associated with Clerk user IDs in Convex

```
Clerk Auth (User Identity) + NextAuth (GitHub OAuth) + Convex (Database) = Complete Solution
```

## Phase 1: Setup & Configuration

### 1.1 Install Dependencies
```bash
# NextAuth for OAuth
npm install next-auth

# Convex for database
npm install convex
npx convex dev  # Initialize Convex project
```

### 1.2 GitHub OAuth App Setup
- Register at: https://github.com/settings/developers
- Application name: "Duckets"
- Homepage URL: `http://localhost:3000` (development)
- Callback URL: `http://localhost:3000/api/auth/callback/github`
- Required scopes: `repo` (for private repos)

### 1.3 Environment Variables
```env
# Keep existing Clerk vars
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=xxx
CLERK_SECRET_KEY=xxx

# Convex
NEXT_PUBLIC_CONVEX_URL=xxx  # From Convex dashboard
CONVEX_DEPLOY_KEY=xxx       # For production deployments

# Add NextAuth vars
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=xxx  # Generate with: openssl rand -base64 32

# GitHub OAuth
GITHUB_ID=xxx
GITHUB_SECRET=xxx

# Encryption for tokens
ENCRYPTION_KEY=xxx  # Generate with: openssl rand -hex 32
```

## Phase 2: NextAuth Configuration

### 2.1 Create `/app/api/auth/[...nextauth]/route.ts`

```typescript
import NextAuth from "next-auth"
import GithubProvider from "next-auth/providers/github"
import { currentUser } from "@clerk/nextjs"
import { api } from "@/convex/_generated/api"
import { ConvexHttpClient } from "convex/browser"
import { encryptToken } from "@/lib/encryption"

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
      authorization: {
        params: {
          scope: 'repo read:user user:email'
        }
      }
    })
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // Get Clerk user
      const clerkUser = await currentUser()
      if (!clerkUser) return false
      
      // Encrypt the access token
      const encryptedToken = await encryptToken(account.access_token)
      
      // Store GitHub connection in Convex
      await convex.mutation(api.github.storeConnection, {
        clerkUserId: clerkUser.id,
        githubId: String(profile.id),
        githubUsername: profile.login,
        githubEmail: profile.email,
        accessToken: encryptedToken,
        scope: account.scope
      })
      
      return true
    },
    async session({ session, token }) {
      // Add Clerk user ID to session
      const clerkUser = await currentUser()
      if (clerkUser) {
        session.clerkUserId = clerkUser.id
      }
      return session
    }
  },
  pages: {
    signIn: '/dashboard',  // Redirect to dashboard after GitHub auth
    error: '/dashboard',   // Handle errors on dashboard
  }
})

export { handler as GET, handler as POST }
```

## Phase 3: Convex Schema & Functions

### 3.1 Convex Schema (`convex/schema.ts`)
```typescript
import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

export default defineSchema({
  githubConnections: defineTable({
    clerkUserId: v.string(),
    githubId: v.string(),
    githubUsername: v.string(),
    githubEmail: v.optional(v.string()),
    accessToken: v.string(), // Encrypted
    refreshToken: v.optional(v.string()),
    scope: v.string(),
    expiresAt: v.optional(v.number()),
  })
    .index("by_clerk_user", ["clerkUserId"])
    .index("by_github_id", ["githubId"]),

  repositories: defineTable({
    connectionId: v.id("githubConnections"),
    githubRepoId: v.string(),
    name: v.string(),
    fullName: v.string(),
    private: v.boolean(),
    description: v.optional(v.string()),
    defaultBranch: v.string(),
    language: v.optional(v.string()),
    htmlUrl: v.string(),
    cloneUrl: v.string(),
    stargazersCount: v.number(),
    forksCount: v.number(),
    lastSynced: v.number(),
  })
    .index("by_connection", ["connectionId"])
    .index("by_github_repo_id", ["githubRepoId"]),

  deployments: defineTable({
    repositoryId: v.id("repositories"),
    clerkUserId: v.string(),
    branch: v.string(),
    commitSha: v.string(),
    status: v.union(
      v.literal("pending"),
      v.literal("building"),
      v.literal("deploying"),
      v.literal("success"),
      v.literal("failed")
    ),
    deployUrl: v.optional(v.string()),
    logs: v.optional(v.string()),
    createdAt: v.number(),
    completedAt: v.optional(v.number()),
  })
    .index("by_repository", ["repositoryId"])
    .index("by_user", ["clerkUserId"]),
})
```

### 3.2 Convex Mutations (`convex/github.ts`)
```typescript
import { mutation, query } from "./_generated/server"
import { v } from "convex/values"

export const storeConnection = mutation({
  args: {
    clerkUserId: v.string(),
    githubId: v.string(),
    githubUsername: v.string(),
    githubEmail: v.optional(v.string()),
    accessToken: v.string(),
    scope: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if connection already exists
    const existing = await ctx.db
      .query("githubConnections")
      .withIndex("by_clerk_user", q => q.eq("clerkUserId", args.clerkUserId))
      .first()

    if (existing) {
      // Update existing connection
      await ctx.db.patch(existing._id, {
        githubId: args.githubId,
        githubUsername: args.githubUsername,
        githubEmail: args.githubEmail,
        accessToken: args.accessToken,
        scope: args.scope,
      })
      return existing._id
    } else {
      // Create new connection
      return await ctx.db.insert("githubConnections", args)
    }
  },
})

export const getConnection = query({
  args: { clerkUserId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("githubConnections")
      .withIndex("by_clerk_user", q => q.eq("clerkUserId", args.clerkUserId))
      .first()
  },
})

export const storeRepositories = mutation({
  args: {
    connectionId: v.id("githubConnections"),
    repositories: v.array(
      v.object({
        githubRepoId: v.string(),
        name: v.string(),
        fullName: v.string(),
        private: v.boolean(),
        description: v.optional(v.string()),
        defaultBranch: v.string(),
        language: v.optional(v.string()),
        htmlUrl: v.string(),
        cloneUrl: v.string(),
        stargazersCount: v.number(),
        forksCount: v.number(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const now = Date.now()
    
    // Store each repository
    for (const repo of args.repositories) {
      const existing = await ctx.db
        .query("repositories")
        .withIndex("by_github_repo_id", q => q.eq("githubRepoId", repo.githubRepoId))
        .first()

      if (existing) {
        // Update existing repository
        await ctx.db.patch(existing._id, {
          ...repo,
          connectionId: args.connectionId,
          lastSynced: now,
        })
      } else {
        // Insert new repository
        await ctx.db.insert("repositories", {
          ...repo,
          connectionId: args.connectionId,
          lastSynced: now,
        })
      }
    }
  },
})

export const getUserRepositories = query({
  args: { clerkUserId: v.string() },
  handler: async (ctx, args) => {
    const connection = await ctx.db
      .query("githubConnections")
      .withIndex("by_clerk_user", q => q.eq("clerkUserId", args.clerkUserId))
      .first()

    if (!connection) return []

    return await ctx.db
      .query("repositories")
      .withIndex("by_connection", q => q.eq("connectionId", connection._id))
      .collect()
  },
})

export const disconnectGitHub = mutation({
  args: { clerkUserId: v.string() },
  handler: async (ctx, args) => {
    const connection = await ctx.db
      .query("githubConnections")
      .withIndex("by_clerk_user", q => q.eq("clerkUserId", args.clerkUserId))
      .first()

    if (connection) {
      // Delete all repositories
      const repos = await ctx.db
        .query("repositories")
        .withIndex("by_connection", q => q.eq("connectionId", connection._id))
        .collect()
      
      for (const repo of repos) {
        await ctx.db.delete(repo._id)
      }
      
      // Delete connection
      await ctx.db.delete(connection._id)
    }
  },
})
```

## Phase 4: Implementation Flow

### 4.1 Dashboard Component Flow
```typescript
import { useAuth } from "@clerk/nextjs"
import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { signIn } from "next-auth/react"

export function Dashboard() {
  const { userId } = useAuth()  // Clerk auth
  const connection = useQuery(api.github.getConnection, 
    userId ? { clerkUserId: userId } : "skip"
  )
  const repositories = useQuery(api.github.getUserRepositories,
    userId ? { clerkUserId: userId } : "skip"
  )

  if (!userId) {
    // Redirect to Clerk sign in
    return <SignIn />
  }

  if (!connection) {
    // Show "Connect GitHub" button
    return (
      <button onClick={() => signIn('github')}>
        Connect GitHub
      </button>
    )
  }

  // Both authenticated - show repos
  return <RepositoryList repositories={repositories} />
}
```

### 4.2 API Route for Fetching Repositories
```typescript
// app/api/github/sync-repos/route.ts
import { auth } from "@clerk/nextjs"
import { ConvexHttpClient } from "convex/browser"
import { api } from "@/convex/_generated/api"
import { decryptToken } from "@/lib/encryption"

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export async function POST() {
  const { userId } = auth()
  if (!userId) {
    return new Response("Unauthorized", { status: 401 })
  }

  // Get connection from Convex
  const connection = await convex.query(api.github.getConnection, { 
    clerkUserId: userId 
  })
  
  if (!connection) {
    return new Response("No GitHub connection", { status: 404 })
  }

  // Decrypt the access token
  const accessToken = await decryptToken(connection.accessToken)

  // Fetch repositories from GitHub
  const response = await fetch('https://api.github.com/user/repos?per_page=100', {
    headers: {
      Authorization: `token ${accessToken}`,
      Accept: 'application/vnd.github.v3+json'
    }
  })

  if (!response.ok) {
    return new Response("Failed to fetch repos", { status: 500 })
  }

  const repos = await response.json()

  // Transform and store in Convex
  const transformedRepos = repos.map((repo: any) => ({
    githubRepoId: String(repo.id),
    name: repo.name,
    fullName: repo.full_name,
    private: repo.private,
    description: repo.description,
    defaultBranch: repo.default_branch,
    language: repo.language,
    htmlUrl: repo.html_url,
    cloneUrl: repo.clone_url,
    stargazersCount: repo.stargazers_count,
    forksCount: repo.forks_count,
  }))

  await convex.mutation(api.github.storeRepositories, {
    connectionId: connection._id,
    repositories: transformedRepos,
  })

  return new Response("Success", { status: 200 })
}
```

### 4.3 Real-time Repository Updates
```typescript
// components/RepositoryList.tsx
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useAuth } from "@clerk/nextjs"

export function RepositoryList() {
  const { userId } = useAuth()
  
  // Real-time updates from Convex
  const repositories = useQuery(api.github.getUserRepositories, 
    userId ? { clerkUserId: userId } : "skip"
  )

  const syncRepos = async () => {
    await fetch('/api/github/sync-repos', { method: 'POST' })
  }

  if (!repositories) return <div>Loading...</div>

  return (
    <div>
      <button onClick={syncRepos}>Sync Repositories</button>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {repositories.map((repo) => (
          <RepositoryCard key={repo._id} repo={repo} />
        ))}
      </div>
    </div>
  )
}
```

## Phase 5: Frontend Components Structure

```
/components/github/
  ├── GitHubConnectButton.tsx    // Initiates OAuth
  ├── GitHubStatus.tsx           // Shows connection status
  ├── RepositoryList.tsx         // Lists all repos
  ├── RepositoryCard.tsx         // Individual repo card
  └── RepositorySearch.tsx       // Search/filter repos
```

## Phase 6: Complete User Flow

### 6.1 Initial Setup
- User signs up/in with Clerk (email, Google, etc.)
- Lands on dashboard
- Sees "Connect GitHub to deploy" prompt

### 6.2 GitHub Connection
- Clicks "Connect GitHub"
- NextAuth redirects to GitHub
- User authorizes app
- Callback stores token linked to Clerk ID
- Returns to dashboard

### 6.3 Repository Selection
- Fetch repos using stored token
- Display in searchable grid
- User selects repo
- Configure deployment settings
- Deploy

## Phase 7: Encryption Utilities

### 7.1 Token Encryption (`lib/encryption.ts`)
```typescript
import crypto from 'crypto'

const algorithm = 'aes-256-gcm'
const key = Buffer.from(process.env.ENCRYPTION_KEY!, 'hex')

export async function encryptToken(token: string): Promise<string> {
  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipheriv(algorithm, key, iv)
  
  let encrypted = cipher.update(token, 'utf8', 'hex')
  encrypted += cipher.final('hex')
  
  const authTag = cipher.getAuthTag()
  
  return iv.toString('hex') + ':' + authTag.toString('hex') + ':' + encrypted
}

export async function decryptToken(encryptedToken: string): Promise<string> {
  const parts = encryptedToken.split(':')
  const iv = Buffer.from(parts[0], 'hex')
  const authTag = Buffer.from(parts[1], 'hex')
  const encrypted = parts[2]
  
  const decipher = crypto.createDecipheriv(algorithm, key, iv)
  decipher.setAuthTag(authTag)
  
  let decrypted = decipher.update(encrypted, 'hex', 'utf8')
  decrypted += decipher.final('utf8')
  
  return decrypted
}
```

## Phase 8: Implementation Timeline

### Week 1: Core Setup
- [ ] Install NextAuth and dependencies
- [ ] Set up GitHub OAuth app
- [ ] Configure NextAuth with GitHub provider
- [ ] Create database schema
- [ ] Implement token storage

### Week 2: API & Integration
- [ ] Build callbacks to link Clerk + NextAuth
- [ ] Create API routes for repos
- [ ] Implement token encryption
- [ ] Add error handling
- [ ] Create disconnect functionality

### Week 3: Frontend
- [ ] Build GitHub connect button
- [ ] Create repository list component
- [ ] Add search/filter functionality
- [ ] Implement loading states
- [ ] Add error boundaries

### Week 4: Polish
- [ ] Token refresh logic
- [ ] Rate limiting
- [ ] Caching layer
- [ ] Testing
- [ ] Documentation

## Key Benefits of This Approach

1. **Best of Both Worlds**
   - Clerk's robust user management
   - NextAuth's proven OAuth implementation
   - Convex's real-time database capabilities

2. **Security**
   - Tokens never exposed to client
   - Encrypted storage with AES-256-GCM
   - Automatic CSRF protection via NextAuth
   - Secure server-side token handling

3. **Real-time Updates**
   - Instant UI updates when data changes
   - No polling required
   - Optimistic updates support

4. **Developer Experience**
   - Type-safe database queries with Convex
   - Well-documented libraries
   - Active communities
   - Battle-tested in production

5. **Scalability**
   - Convex handles scaling automatically
   - No database connection pooling issues
   - Built-in caching and optimization

## Security Considerations

### Token Storage
- Encrypt tokens using AES-256-GCM
- Store encryption key in environment variable
- Never send raw tokens to frontend

### API Protection
- All routes require Clerk authentication
- Validate Clerk session on each request
- Implement rate limiting

### CSRF Protection
- NextAuth handles this automatically
- State parameter validation
- Secure callback URLs

## Error Handling Strategy

### Token Expiration
- Implement refresh token logic
- Graceful re-authentication flow
- Clear error messages to users

### API Rate Limits
- Implement caching layer
- Show user-friendly messages
- Retry logic with exponential backoff

### Network Errors
- Proper error boundaries
- Retry mechanisms
- Offline state handling

## Why Convex for This Use Case

### Advantages Over Traditional Databases

1. **Real-time by Default**
   - Automatic subscriptions to data changes
   - No WebSocket setup required
   - Instant UI updates

2. **Type Safety**
   - Full TypeScript support
   - Schema validation
   - Auto-generated API types

3. **Serverless Architecture**
   - No connection pooling issues
   - Automatic scaling
   - No cold starts for database connections

4. **Built-in Features**
   - File storage for deployment artifacts
   - Scheduled functions for token refresh
   - HTTP actions for webhooks

5. **Developer Experience**
   - Hot reload in development
   - Time-travel debugging
   - One-command deployment

## Session Strategy Options

### JWT (Recommended for this use case)
**Pros:**
- Stateless
- Fast
- No database lookups

**Cons:**
- Can't revoke easily
- Size limitations

### Database Sessions
**Pros:**
- More secure
- Revocable
- More data storage

**Cons:**
- Database lookups
- Slower
- More complex

## Next Steps & Questions

### Immediate Actions Needed
1. Register GitHub OAuth App on GitHub
2. Set up Convex project (`npx convex dev`)
3. Configure environment variables
4. Implement encryption utilities
5. Create Convex schema and functions
6. Set up NextAuth with GitHub provider
7. Build UI components

### Convex-Specific Considerations

1. **Data Modeling**
   - Use indexes for efficient queries
   - Consider data denormalization for performance
   - Plan for pagination with large repo lists

2. **Security**
   - Never store unencrypted tokens
   - Use Convex's built-in auth helpers
   - Implement row-level security if needed

3. **Performance**
   - Cache repository data appropriately
   - Use Convex's subscription system wisely
   - Batch operations when possible

4. **Additional Convex Features to Consider**
   - **Scheduled Functions**: Auto-refresh repositories
   - **HTTP Actions**: GitHub webhooks for real-time updates
   - **File Storage**: Store deployment configurations
   - **Background Jobs**: Long-running deployment tasks

## Alternative Approaches Considered

### Pure Clerk Solution
- Clerk doesn't have built-in GitHub OAuth
- Would require custom OAuth implementation
- More complex, less maintained

### Pure NextAuth Solution
- Would replace Clerk entirely
- Lose Clerk's user management features
- More work to implement

### Manual OAuth Implementation
- Full control but more work
- Security risks if not done properly
- Maintenance burden

## Conclusion

The NextAuth + Clerk + Convex stack provides the ideal solution for GitHub OAuth integration with:
- **Clerk**: Robust user authentication and management
- **NextAuth**: Battle-tested OAuth implementation
- **Convex**: Real-time database with type safety and automatic scaling

This architecture offers:
1. **Security**: Encrypted token storage, server-side token handling
2. **Performance**: Real-time updates, optimistic UI, automatic caching
3. **Developer Experience**: Full type safety, hot reload, one-command deployment
4. **Scalability**: Serverless architecture, automatic scaling, no connection pooling issues

The combination of these three technologies creates a production-ready solution that's both powerful and maintainable.