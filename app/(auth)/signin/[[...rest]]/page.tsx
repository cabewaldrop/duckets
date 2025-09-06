"use client"

import * as React from 'react'
import { useSignIn } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Eye, EyeOff, ChevronDown } from 'lucide-react'

export default function SignInPage() {
  const { isLoaded, signIn, setActive } = useSignIn()
  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [error, setError] = React.useState('')
  const [showPassword, setShowPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [dataRegion, setDataRegion] = React.useState('us-east-1')
  const router = useRouter()

  // Handle the submission of the sign-in form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    if (!isLoaded) {
      setIsLoading(false)
      return
    }

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      })

      // If sign-in process is complete, set the created session as active
      // and redirect the user
      if (signInAttempt.status === 'complete') {
        await setActive({
          session: signInAttempt.createdSessionId,
          navigate: async ({ session }) => {
            if (session?.currentTask) {
              console.log('Session has task:', session?.currentTask)
              return
            }
            await router.push('/dashboard')
          },
        })
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        console.error(JSON.stringify(signInAttempt, null, 2))
        setError('Sign in failed. Please try again.')
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2))
      setError(err.errors?.[0]?.message || 'Invalid email or password')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-100 flex font-commissioner">
      {/* Left Panel - Welcome Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center p-16 border-r border-stone-200">
        <div className="max-w-md text-center">
          {/* Large Duckets Logo */}
          <div className="mb-8">
            <Image 
              src="/duckets-logo.png" 
              alt="Duckets Logo" 
              width={120} 
              height={120}
              className="mx-auto rounded-2xl shadow-lg"
            />
          </div>
          
          <h1 className="text-4xl font-bold text-duckets-purple mb-4">
            Welcome to Duckets Cloud!
          </h1>
          
          <p className="text-lg text-stone-600 leading-relaxed">
            Deploy your applications to AWS ECS with the simplicity of Vercel
          </p>

          {/* Decorative element */}
          <div className="mt-12 flex justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-duckets-purple/20"></div>
            <div className="w-2 h-2 rounded-full bg-duckets-purple/40"></div>
            <div className="w-2 h-2 rounded-full bg-duckets-purple/60"></div>
            <div className="w-2 h-2 rounded-full bg-duckets-purple"></div>
            <div className="w-2 h-2 rounded-full bg-duckets-purple/60"></div>
            <div className="w-2 h-2 rounded-full bg-duckets-purple/40"></div>
            <div className="w-2 h-2 rounded-full bg-duckets-purple/20"></div>
          </div>
        </div>
      </div>

      {/* Right Panel - Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-lg">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-10">
            {/* Mobile Logo - Only visible on small screens */}
            <div className="lg:hidden mb-8 text-center">
              <Image 
                src="/duckets-logo.png" 
                alt="Duckets Logo" 
                width={60} 
                height={60}
                className="mx-auto rounded-xl mb-4"
              />
              <h2 className="text-2xl font-bold text-duckets-purple">Duckets Cloud</h2>
            </div>

            <h1 className="text-3xl font-bold text-center mb-8 text-stone-900">Log in</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Data Region Dropdown */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Data region <span className="text-amber-600 hover:underline cursor-help">(what is this?)</span>
                </label>
                <div className="relative">
                  <select
                    value={dataRegion}
                    onChange={(e) => setDataRegion(e.target.value)}
                    className="w-full px-4 py-3 pr-10 border border-stone-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-duckets-purple/20 focus:border-duckets-purple text-base"
                    disabled={isLoading}
                  >
                    <option value="us-east-1">United States</option>
                    <option value="eu-west-1">European Union</option>
                    <option value="ap-southeast-1">Asia Pacific</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" size={20} />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  placeholder="email@yourcompany.com"
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-duckets-purple/20 focus:border-duckets-purple text-base"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-stone-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-12 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-duckets-purple/20 focus:border-duckets-purple text-base"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-stone-400 hover:text-stone-600" />
                    ) : (
                      <Eye className="h-5 w-5 text-stone-400 hover:text-stone-600" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-duckets-purple hover:bg-duckets-purple/90 text-white font-semibold py-3.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                {isLoading ? 'Signing in...' : 'Log in'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-base text-stone-600 mb-6">
                Don't have an account?{" "}
                <Link href="/signup" className="text-amber-600 hover:text-amber-700 font-semibold">
                  Create an account
                </Link>
              </p>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-stone-500">Or log in with</span>
                </div>
              </div>

              {/* OAuth options */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    if (!isLoaded || !signIn) return
                    signIn.authenticateWithRedirect({
                      strategy: 'oauth_google',
                      redirectUrl: '/signin/sso-callback',
                      redirectUrlComplete: '/dashboard'
                    })
                  }}
                  disabled={isLoading}
                  className="inline-flex justify-center items-center py-3 px-4 border-2 border-stone-300 rounded-lg bg-white text-sm font-medium text-stone-700 hover:bg-stone-50 hover:border-stone-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    if (!isLoaded || !signIn) return
                    signIn.authenticateWithRedirect({
                      strategy: 'oauth_github',
                      redirectUrl: '/signin/sso-callback',
                      redirectUrlComplete: '/dashboard'
                    })
                  }}
                  disabled={isLoading}
                  className="inline-flex justify-center items-center py-3 px-4 border-2 border-stone-300 rounded-lg bg-white text-sm font-medium text-stone-700 hover:bg-stone-50 hover:border-stone-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.99-.4 3.01-.41 1.02.01 2.05.14 3.01.41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.69.83.57C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  GitHub
                </button>

                <button
                  type="button"
                  disabled={isLoading}
                  className="inline-flex justify-center items-center py-3 px-4 border-2 border-stone-300 rounded-lg bg-white text-sm font-medium text-stone-700 hover:bg-stone-50 hover:border-stone-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="#FC6D26">
                    <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.49h8.1l2.44-7.51A.42.42 0 0 1 18.6 2a.43.43 0 0 1 .58 0 .42.42 0 0 1 .11.18l2.44 7.51L23 13.45a.84.84 0 0 1-.35.94z"/>
                  </svg>
                  GitLab
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}