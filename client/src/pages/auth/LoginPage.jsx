import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import { useAuth } from '../../context/AuthContext'
import { APP_NAME } from '../../utils/constants'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    setError('')
    const result = await login(values)
    if (result.error) {
      setError(result.error.message)
      return
    }
    navigate(result.user.role === 'admin' ? '/admin/dashboard' : '/dashboard')
  }

  async function demo(role) {
    const result = await login({ demoRole: role })
    navigate(role === 'admin' ? '/admin/dashboard' : '/dashboard')
    return result
  }

  return (
    <div className="rounded-lg border border-line bg-white p-6 shadow-card">
      <h1 className="text-xl font-semibold text-navy-dark">Sign in to {APP_NAME}</h1>
      <p className="mt-1 text-sm text-muted">Official authentication will be provided by the backend. Passwords are not stored in this browser app.</p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="block text-sm">
          Email
          <input
            type="email"
            className="mt-1 w-full rounded-md border border-line px-3 py-2"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email ? <span className="text-xs text-danger">{errors.email.message}</span> : null}
        </label>
        <label className="block text-sm">
          Password
          <input
            type="password"
            className="mt-1 w-full rounded-md border border-line px-3 py-2"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password ? <span className="text-xs text-danger">{errors.password.message}</span> : null}
        </label>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          Sign in
        </Button>
      </form>
      <div className="mt-6 rounded-md border border-dashed border-line p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Demo access — not production authentication</p>
        <div className="mt-3 grid gap-2">
          <Button variant="secondary" onClick={() => demo('learner')}>
            Continue as demo learner
          </Button>
          <Button variant="secondary" onClick={() => demo('admin')}>
            Continue as demo administrator
          </Button>
        </div>
      </div>
      <div className="mt-4 flex justify-between text-sm">
        <Link className="text-brand" to="/register">
          Register
        </Link>
        <Link className="text-brand" to="/forgot-password">
          Forgot password
        </Link>
      </div>
    </div>
  )
}
