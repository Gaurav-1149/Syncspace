import { ArrowLeftRight, RocketIcon, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { login } from '../../hooks/authhooks'
import { useUser } from '../../context/authContext'

type LoginErrors = {
  email?: string
  password?: string
}

const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email)

const Login = () => {
  const navigate = useNavigate() 

  const {setAuthUser} = useUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<LoginErrors>({})
  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateForm = () => {
    const nextErrors: LoginErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Password is required.'
    } else if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async(event: any) => {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    console.log(email, password);
    
    const res = await login(email, password)
    console.log(res);
    
      setIsSubmitting(false)

      setAuthUser(res.user)

      navigate("/")

  }

  const handleGoogleSignIn = () => {
    setErrors({})
    setStatus('Google sign in is ready to connect when OAuth is configured.')
  }

  return (
    <main className="h-screen bg-white font-sans text-[#0a0a0a] antialiased">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left panel — branding */}
        <section className="relative hidden overflow-hidden bg-[#030806] px-4 py-5 text-white lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:px-14 xl:px-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_85%_0%,rgba(34,197,94,0.18),transparent_55%)]" />

          <div className="relative z-10">
            <p className="text-xl font-bold tracking-tight">Syncspace</p>

            <div className="mt-12 max-w-lg xl:mt-16">
              <h1 className="text-[2.75rem] font-extrabold leading-[1.08] tracking-tight xl:text-5xl">
                <p>Welcome back to</p>
                <span className="text-[#22c55e]">Syncspace.</span>
              </h1>
              <div className='mt-5 gap-4 w-full'>
                <div className='flex p-3'>
                  <div className='p-3 text-[#4AE176]'>
                    <div className='border p-1.5 rounded-lg border-gray-500/60'>
                    <RocketIcon/>
                    </div>
                    </div>
                  <div>
                    <p className='text-2xl font-bold'>Resume your flow</p>
                    <p className='opacity-60'>Pick up exactly where you left off in your collaborative workspace.</p>
                  </div>
                </div>
                 <div className='flex p-3'>
                  <div className='p-3 text-[#4AE176]'>
                    <div className='border p-1.5 rounded-lg border-gray-500/60'><Users/></div>
                  </div>
                  <div>
                    <p className='text-2xl font-bold'>Connect with team</p>
                    <p className='opacity-60'>Seamless communication with real-time presence indicators.</p>
                  </div>
                </div>
                 <div className='flex p-3'>
                  <div className='p-3 text-[#4AE176]'>
                    <div className='border p-1.5 rounded-lg border-gray-500/60'><ArrowLeftRight/></div>
                  </div>
                  <div>
                    <p className='text-2xl font-bold'>All docs in sync</p>
                    <p className='opacity-60'>Single source of truth for all your technical documentation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <div className="h-px bg-white/10" />
            <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Trusted by 1,200+ teams
            </p>
            <div className="mt-5 flex gap-6">
              <div className="h-6 w-24 rounded bg-white/10" />
              <div className="h-6 w-20 rounded bg-white/10" />
              <div className="h-6 w-28 rounded bg-white/10" />
            </div>
            <p className="mt-12 text-xs text-white/35">
              © 2024 Syncspace Inc. Precision Engineering for Teams.
            </p>
          </div>
        </section>

        {/* Right panel — login form */}
        <section className="flex min-h-screen flex-col px-6 py-8 sm:px-10 lg:px-14 xl:px-16">
          <div className="flex flex-1 items-center justify-center py-10">
            <div className="w-full max-w-105">
              <header>
                <h1 className="text-3xl font-bold tracking-tight sm:text-[2rem]">
                  Sign in to your account
                </h1>
                <p className="mt-2 text-sm text-[#737373] sm:text-base">
                  Enter your credentials to access your workspace.
                </p>
              </header>

              <form onSubmit={handleSubmit} className="mt-10 space-y-5" noValidate>
                <div>
                  <label
                    htmlFor="email"
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e5e5e5] px-4 text-sm text-black outline-none transition placeholder:text-[#a3a3a3] focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                  ) : null}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="password"
                      className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]"
                    >
                      Password
                    </label>
                    
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e5e5e5] px-4 text-sm text-black outline-none transition placeholder:text-[#a3a3a3] focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                  {errors.password ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.password}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 h-12 w-full rounded-xl bg-black text-sm font-medium text-white transition-colors hover:bg-[#171717] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Signing in...' : 'Sign in'}
                </button>

                {status ? (
                  <p className="rounded-lg bg-[#f0fdf4] px-4 py-2.5 text-center text-xs font-medium text-[#15803d]">
                    {status}
                  </p>
                ) : null}
              </form>

              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-[#e5e5e5]" />
                <span className="text-sm font-medium text-[#4AE176]">OR</span>
                <div className="h-px flex-1 bg-[#e5e5e5]" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#e5e5e5] bg-white text-sm font-medium text-[#171717] transition-colors hover:border-[#d4d4d4] hover:bg-[#fafafa]"
              >
                
                Continue with Google
              </button>

              <p className="mt-8 text-center text-sm text-[#737373]">
                Don&apos;t have an account?{' '}
                <Link
                  to="/signup"
                  className="font-semibold text-[#22c55e] transition-colors hover:text-[#16a34a]"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>

          <footer className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#737373] lg:justify-end">
            <a href="#privacy" className="transition-colors hover:text-black">
              Privacy Policy
            </a>
            <a href="#terms" className="transition-colors hover:text-black">
              Terms of Service
            </a>
            <a href="#help" className="transition-colors hover:text-black">
              Help Center
            </a>
          </footer>
        </section>
      </div>
    </main>
  )
}

export default Login
