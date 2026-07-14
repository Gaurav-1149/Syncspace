import { FolderSync, ScanQrCode, Users } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { signup } from '../../hooks/authhooks'

type SignupErrors = {
  name?: string
  email?: string
  password?: string
  passwordRepeat?: string
}

const Signup = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordRepeat, setPasswordRepeat] = useState('')
  const [errors, setErrors] = useState<SignupErrors>({})

  const [isSubmitting, setIsSubmitting] = useState(false)

 

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()


    

    setIsSubmitting(true)

    try {
      await signup(name, email, password, passwordRepeat)
      navigate('/login')
    } catch (error: unknown) {

    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoogleSignIn = () => {
    setErrors({})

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
                <p>Build better together,</p>
                <p>faster</p>
              </h1>
              <div className='mt-5 gap-4 w-full'>
                <div className='flex p-3'>
                  <div className='p-3 text-[#4AE176]'>
                    <div className='border p-1.5 rounded-lg border-gray-500/60'>
                    <Users/>
                    </div>
                    </div>
                  <div>
                    <p className='text-2xl font-bold'>Collaborate in real-time</p>
                    <p className='opacity-60'>Work alongside your team with millisecond latency, no more merge conflicts.</p>
                  </div>
                </div>
                 <div className='flex p-3'>
                  <div className='p-3 text-[#4AE176]'>
                    <div className='border p-1.5 rounded-lg border-gray-500/60'><ScanQrCode/></div>
                  </div>
                  <div>
                    <p className='text-2xl font-bold'>Organize with ease</p>
                    <p className='opacity-60'>Visual workflows that keep your team focused on what actually matters.</p>
                  </div>
                </div>
                 <div className='flex p-3'>
                  <div className='p-3 text-[#4AE176]'>
                    <div className='border p-1.5 rounded-lg border-gray-500/60'><FolderSync/></div>
                  </div>
                  <div>
                    <p className='text-2xl font-bold'>Stay in sync</p>
                    <p className='opacity-60'>Automated updates across all your workspaces, from mobile to desktop.</p>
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

        {/* Right panel — signup form */}
        <section className="flex h-screen flex-col px-6 py-8 sm:px-10 lg:px-14 xl:px-16">
          <div className="flex flex-1 items-center justify-center py-10">
            <div className="w-full max-w-105">
              <header>
                <h1 className="text-2xl font-bold tracking-tight sm:text-[2rem]">
                  Create your account
                </h1>
                <p className="mt-2 text-xs text-[#737373] sm:text-base">
                  Enter your details to get started with your workspace.
                </p>
              </header>

              <form onSubmit={handleSubmit} className="mt-3 space-y-1" noValidate>
                <div>
                  <label
                    htmlFor="name"
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e5e5e5] px-4 text-sm text-black outline-none transition placeholder:text-[#a3a3a3] focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                  ) : null}
                </div>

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
                  <label
                    htmlFor="password"
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e5e5e5] px-4 text-sm text-black outline-none transition placeholder:text-[#a3a3a3] focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                  {errors.password ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.password}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="passwordRepeat"
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#737373]"
                  >
                    Confirm password
                  </label>
                  <input
                    id="passwordRepeat"
                    type="password"
                    value={passwordRepeat}
                    onChange={(event) => setPasswordRepeat(event.target.value)}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.passwordRepeat)}
                    className="mt-2 h-12 w-full rounded-xl border border-[#e5e5e5] px-4 text-sm text-black outline-none transition placeholder:text-[#a3a3a3] focus:border-black focus:ring-2 focus:ring-black/5"
                  />
                  {errors.passwordRepeat ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.passwordRepeat}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 h-12 w-full rounded-xl bg-black text-sm font-medium text-white transition-colors hover:bg-[#171717] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Creating account...' : 'Sign up'}
                </button>

                {status ? (
                  <p className="rounded-lg bg-red-50 px-4 py-2 text-center text-xs font-medium text-red-600">
                    {status}
                  </p>
                ) : null}
              </form>

              <div className="my-4 flex items-center gap-4">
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

              <p className="mt-2 text-center text-sm text-[#737373]">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-semibold text-[#22c55e] transition-colors hover:text-[#16a34a]"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Signup
