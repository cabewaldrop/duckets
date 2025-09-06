"use client"

import * as React from 'react'
import { useSignUp } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle2, Eye, EyeOff, ChevronDown } from 'lucide-react'

export default function SignUpPage() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const [emailAddress, setEmailAddress] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [firstName, setFirstName] = React.useState('')
  const [lastName, setLastName] = React.useState('')
  const [verifying, setVerifying] = React.useState(false)
  const [code, setCode] = React.useState('')
  const [error, setError] = React.useState('')
  const [showPassword, setShowPassword] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [dataRegion, setDataRegion] = React.useState('us-east-1')
  const router = useRouter()

  // Handle submission of the sign-up form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    if (!isLoaded) {
      setIsLoading(false)
      return
    }

    try {
      await signUp.create({
        emailAddress,
        password,
        firstName,
        lastName,
      })

      await signUp.prepareEmailAddressVerification({
        strategy: 'email_code',
      })

      setVerifying(true)
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2))
      setError(err.errors?.[0]?.message || 'An error occurred during sign up')
    } finally {
      setIsLoading(false)
    }
  }

  // Handle the submission of the verification form
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    if (!isLoaded) {
      setIsLoading(false)
      return
    }

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      })

      if (signUpAttempt.status === 'complete') {
        await setActive({
          session: signUpAttempt.createdSessionId,
          navigate: async ({ session }) => {
            if (session?.currentTask) {
              console.log('Session has task:', session?.currentTask)
              return
            }
            await router.push('/dashboard')
          },
        })
      } else {
        console.error(JSON.stringify(signUpAttempt, null, 2))
        setError('Verification failed. Please try again.')
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2))
      setError(err.errors?.[0]?.message || 'Invalid verification code')
    } finally {
      setIsLoading(false)
    }
  }

  // Render verification form
  if (verifying) {
    return (
      <div className="min-h-screen bg-stone-100 flex items-center justify-center p-8 font-commissioner">
        <div className="w-full max-w-lg">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-10">
            <h1 className="text-3xl font-bold text-center mb-2 text-stone-900">Verify your email</h1>
            <p className="text-stone-600 mb-8 text-center">
              We've sent a verification code to <strong className="text-stone-900">{emailAddress}</strong>
            </p>
            
            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label htmlFor="code" className="block text-sm font-medium text-stone-700 mb-2">
                  Verification Code
                </label>
                <input
                  id="code"
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Enter 6-digit code"
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-duckets-purple/20 focus:border-duckets-purple text-base"
                  required
                  disabled={isLoading}
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-duckets-purple hover:bg-duckets-purple/90 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                {isLoading ? 'Verifying...' : 'Verify Email'}
              </button>
            </form>

            <button
              onClick={() => {
                setVerifying(false)
                setCode('')
                setError('')
              }}
              className="mt-6 text-sm text-duckets-purple hover:text-duckets-purple/80 w-full text-center font-medium"
            >
              ← Back to sign up
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Render sign-up form
  return (
    <div className="min-h-screen bg-stone-100 flex font-commissioner">
      {/* Left Panel - Benefits */}
      <div className="hidden lg:flex lg:w-[45%] bg-white p-16 items-center justify-center border-r border-stone-200">
        <div className="max-w-lg">
          <div className="flex items-center mb-12">
            <div className="text-4xl font-bold text-duckets-purple">
              Duckets Cloud
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex gap-4">
              <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold mb-2 text-stone-900 text-lg">Free usage every month - even on paid plans</h3>
                <p className="text-stone-600 text-base leading-relaxed">
                  1M free events, 5K free session recordings, and more. Every month. Forever.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold mb-2 text-stone-900 text-lg">Start collecting data immediately</h3>
                <p className="text-stone-600 text-base leading-relaxed">
                  Integrate with developer-friendly APIs or a low-code web snippet.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle2 className="text-green-600 mt-0.5 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold mb-2 text-stone-900 text-lg">Join industry leaders that run on Duckets</h3>
                <p className="text-stone-600 text-base leading-relaxed">
                  Airbus, Hasura, Y Combinator, Staples, and thousands more trust Duckets as their Product OS.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-base text-stone-800 leading-relaxed">
              Did you know? You can use our{" "}
              <a href="#" className="text-duckets-purple hover:underline font-semibold">
                Duckets Cloud EU
              </a>{" "}
              for a GDPR-ready deployment.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Sign Up Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-lg">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-10">
            <h1 className="text-3xl font-bold text-center mb-8 text-stone-900">Get started</h1>
            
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

              {/* OAuth Sign Up */}
              <div>
                <p className="text-sm text-stone-600 text-center mb-4">Sign up with</p>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isLoaded || !signUp) return
                      signUp.authenticateWithRedirect({
                        strategy: 'oauth_google',
                        redirectUrl: '/signup/sso-callback',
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
                      if (!isLoaded || !signUp) return
                      signUp.authenticateWithRedirect({
                        strategy: 'oauth_github',
                        redirectUrl: '/signup/sso-callback',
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

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-stone-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-stone-500">Or use email & password</span>
                </div>
              </div>

              {/* Email and Password Fields */}
              <div className="space-y-4">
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
              </div>

              {error && (
                <div className="text-red-600 text-sm">{error}</div>
              )}

              {/* Add the CAPTCHA div for bot protection */}
              <div id="clerk-captcha" />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-duckets-purple hover:bg-duckets-purple/90 text-white font-semibold py-3.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                {isLoading ? 'Creating account...' : 'Continue'}
              </button>
            </form>
            
            <div className="mt-8 text-center text-base text-stone-600">
              Already have an account?{" "}
              <Link href="/signin" className="text-amber-600 hover:text-amber-700 font-semibold">
                Log in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}