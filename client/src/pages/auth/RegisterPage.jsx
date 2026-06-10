import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, Loader2, UserPlus } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [showPwd, setShowPwd] = useState(false)
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm()
  const password = watch('password')

  const onSubmit = async (data) => {
    try {
      const user = await registerUser({ name: `${data.firstName} ${data.lastName}`, email: data.email, phone: data.phone, password: data.password })
      toast.success('Account created! Welcome to SparkleClean Pro!')
      navigate('/customer')
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <>
      <Helmet><title>Create Account | SparkleClean Pro</title></Helmet>
      <div className="min-h-screen flex items-center justify-center px-4 py-12 hero-gradient">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-xl">✦</div>
              <span className="font-display font-bold text-white text-2xl">SparkleClean <span className="text-teal-400">Pro</span></span>
            </Link>
            <h1 className="font-display font-bold text-3xl text-white">Create Account</h1>
            <p className="text-navy-400 mt-2">Join thousands of happy Toronto clients</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="p-8 rounded-3xl glass border border-white/10 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-navy-300">First Name</label>
                <input className={`input-dark px-4 py-3 rounded-xl ${errors.firstName?'border-red-500/50':''}`}
                  placeholder="Jane" {...register('firstName',{required:true})} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-navy-300">Last Name</label>
                <input className={`input-dark px-4 py-3 rounded-xl ${errors.lastName?'border-red-500/50':''}`}
                  placeholder="Smith" {...register('lastName',{required:true})} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-navy-300">Email Address</label>
              <input type="email" className={`input-dark px-4 py-3 rounded-xl ${errors.email?'border-red-500/50':''}`}
                placeholder="jane@example.com" {...register('email',{required:true})} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-navy-300">Phone Number</label>
              <input type="tel" className="input-dark px-4 py-3 rounded-xl" placeholder="416-555-0123" {...register('phone')} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-navy-300">Password</label>
              <div className="relative">
                <input type={showPwd?'text':'password'} className={`input-dark px-4 py-3 pr-12 rounded-xl w-full ${errors.password?'border-red-500/50':''}`}
                  placeholder="Min. 8 characters" {...register('password',{required:true,minLength:8})} />
                <button type="button" onClick={()=>setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-navy-400 hover:text-white">
                  {showPwd?<EyeOff size={16}/>:<Eye size={16}/>}
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-navy-300">Confirm Password</label>
              <input type="password" className={`input-dark px-4 py-3 rounded-xl ${errors.confirmPassword?'border-red-500/50':''}`}
                placeholder="••••••••" {...register('confirmPassword',{required:true, validate: v => v === password || 'Passwords do not match'})} />
              {errors.confirmPassword && <span className="text-xs text-red-400">{errors.confirmPassword.message}</span>}
            </div>
            <button type="submit" disabled={isSubmitting}
              className="w-full btn-gradient py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60">
              {isSubmitting ? <><Loader2 size={16} className="animate-spin"/>Creating account…</> : <><UserPlus size={16}/>Create Account</>}
            </button>
            <p className="text-center text-sm text-navy-400">
              Already have an account? <Link to="/login" className="text-teal-400 hover:underline">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
