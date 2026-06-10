import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, Loader2, LogIn } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate   = useNavigate()
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async ({ email, password }) => {
    try {
      const user = await login(email, password)
      toast.success(`Welcome back, ${user.name}!`)
      navigate(`/${user.role}`)
    } catch (err) {
      toast.error(err.message)
    }
  }

  const DEMO = [
    { role: 'Admin',    email: 'admin@sparklecleen.ca',   password: 'admin123'   },
    { role: 'Customer', email: 'customer@sparklecleen.ca',password: 'customer123'},
    { role: 'Cleaner',  email: 'cleaner@sparklecleen.ca', password: 'cleaner123' },
  ]

  return (
    <>
      <Helmet><title>Sign In | SparkleCleen Pro</title></Helmet>
      <div className="min-h-screen flex items-center justify-center px-4 hero-gradient">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-xl">✦</div>
              <span className="font-display font-bold text-white text-2xl">SparkleCleen <span className="text-teal-400">Pro</span></span>
            </Link>
            <h1 className="font-display font-bold text-3xl text-white">Welcome Back</h1>
            <p className="text-navy-400 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-8 rounded-3xl glass border border-white/10 space-y-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-navy-300">Email Address</label>
              <input type="email" className={`input-dark px-4 py-3 rounded-xl ${errors.email ? 'border-red-500/50':''}`}
                placeholder="you@example.com"
                {...register('email', { required: 'Email is required' })} />
              {errors.email && <span className="text-xs text-red-400">{errors.email.message}</span>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-navy-300">Password</label>
              <div className="relative">
                <input type={showPwd ? 'text' : 'password'} className={`input-dark px-4 py-3 pr-12 rounded-xl w-full ${errors.password ? 'border-red-500/50':''}`}
                  placeholder="••••••••"
                  {...register('password', { required: 'Password is required' })} />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-white">
                  {showPwd ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
              {errors.password && <span className="text-xs text-red-400">{errors.password.message}</span>}
            </div>
            <button type="submit" disabled={isSubmitting}
              className="w-full btn-gradient py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60">
              {isSubmitting ? <><Loader2 size={16} className="animate-spin"/>Signing in…</> : <><LogIn size={16}/>Sign In</>}
            </button>
            <p className="text-center text-sm text-navy-400">
              Don't have an account? <Link to="/register" className="text-teal-400 hover:underline">Sign up</Link>
            </p>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 p-5 rounded-2xl glass border border-amber-500/20">
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">🔑 Demo Credentials</p>
            <div className="space-y-2">
              {DEMO.map(d => (
                <div key={d.role} className="flex items-center justify-between text-xs">
                  <span className="text-navy-300 font-medium w-16">{d.role}:</span>
                  <span className="text-navy-400 flex-1">{d.email}</span>
                  <span className="text-teal-400 font-mono ml-2">{d.password}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
