Vercel Deployment: Project Requirements

1. Project Objective
   The objective of this document is to provide a clear, step-by-step guide for deploying a Next.js application to Vercel. This process will ensure the application is correctly configured with all necessary environment variables and that it can be automatically deployed on every code change via a Git integration.

2. Prerequisites
   A Vercel account.

A GitHub account.

A Next.js application with a remote Git repository (e.g., on GitHub, GitLab, or Bitbucket).

3. Deployment Steps
   Step 3.1: Connect Your Git Repository
   Log in to your Vercel account.

From your Vercel dashboard, click the "Add New..." button and select "Project."

Choose your Git provider (e.g., GitHub). You may need to authorize Vercel to access your repositories.

Import the repository for your Next.js application.

Vercel will automatically detect that it is a Next.js project and pre-configure the build settings. You can typically leave these as default.

Step 3.2: Configure Environment Variables
This is a critical step for your application, as it relies on several secrets and public variables. You will need to add these directly in the Vercel Project Settings.

From the project dashboard in Vercel, navigate to "Settings" and then "Environment Variables."

Add the following variables exactly as they appear below, ensuring their values are correct. You will need to get these values from your Clerk and GitHub App dashboards.

GITHUB_APP_ID: The unique ID for your GitHub App.

GITHUB_APP_PRIVATE_KEY: The entire content of your .pem private key file.

GITHUB_APP_CLIENT_SECRET: The client secret for your GitHub App.

NEXT*PUBLIC_GITHUB_APP_SLUG: The URL-friendly slug for your GitHub App. This variable is prefixed with NEXT_PUBLIC* to be available on the client-side.

CLERK_SECRET_KEY: Your Clerk secret key.

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: Your Clerk publishable key.

For each variable, ensure it is scoped to the correct environments (e.g., "Production," "Preview," and "Development").

Step 3.3: Initiate the Deployment
After configuring the environment variables, click the "Deploy" button.

Vercel will install your project dependencies, build the application, and deploy it. You can monitor the progress on the dashboard.

Upon a successful deployment, Vercel will provide a unique URL for your application.

4. Post-Deployment Checks
   Verify that your application loads correctly using the Vercel URL.

Confirm that the GitHub App installation link works as expected.

Test that the "Fetch Repositories" button retrieves data correctly, which confirms that your environment variables are configured properly.

Update your GitHub App's "Homepage URL" and "Callback URL" in the GitHub App settings to the production URL provided by Vercel (e.g., https://my-app.vercel.app). This is essential for the authentication flow to work in production.ercel Deployment: Project Requirements

1. Project Objective
   The objective of this document is to provide a clear, step-by-step guide for deploying a Next.js application to Vercel. This process will ensure the application is correctly configured with all necessary environment variables and that it can be automatically deployed on every code change via a Git integration.

2. Prerequisites
   A Vercel account.

A GitHub account.

A Next.js application with a remote Git repository (e.g., on GitHub, GitLab, or Bitbucket).

3. Deployment Steps
   Step 3.1: Connect Your Git Repository
   Log in to your Vercel account.

From your Vercel dashboard, click the "Add New..." button and select "Project."

Choose your Git provider (e.g., GitHub). You may need to authorize Vercel to access your repositories.

Import the repository for your Next.js application.

Vercel will automatically detect that it is a Next.js project and pre-configure the build settings. You can typically leave these as default.

Step 3.2: Configure Environment Variables
This is a critical step for your application, as it relies on several secrets and public variables. You will need to add these directly in the Vercel Project Settings.

From the project dashboard in Vercel, navigate to "Settings" and then "Environment Variables."

Add the following variables exactly as they appear below, ensuring their values are correct. You will need to get these values from your Clerk and GitHub App dashboards.

GITHUB_APP_ID: The unique ID for your GitHub App.

GITHUB_APP_PRIVATE_KEY: The entire content of your .pem private key file.

GITHUB_APP_CLIENT_SECRET: The client secret for your GitHub App.

NEXT*PUBLIC_GITHUB_APP_SLUG: The URL-friendly slug for your GitHub App. This variable is prefixed with NEXT_PUBLIC* to be available on the client-side.

CLERK_SECRET_KEY: Your Clerk secret key.

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: Your Clerk publishable key.

For each variable, ensure it is scoped to the correct environments (e.g., "Production," "Preview," and "Development").

Step 3.3: Initiate the Deployment
After configuring the environment variables, click the "Deploy" button.

Vercel will install your project dependencies, build the application, and deploy it. You can monitor the progress on the dashboard.

Upon a successful deployment, Vercel will provide a unique URL for your application.

4. Post-Deployment Checks
   Verify that your application loads correctly using the Vercel URL.

Confirm that the GitHub App installation link works as expected.

Test that the "Fetch Repositories" button retrieves data correctly, which confirms that your environment variables are configured properly.

Update your GitHub App's "Homepage URL" and "Callback URL" in the GitHub App settings to the production URL provided by Vercel (e.g., https://my-app.vercel.app). This is essential for the authentication flow to work in production.
