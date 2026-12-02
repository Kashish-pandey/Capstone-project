import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import { register as registerUser } from '../../services/authService'

export default function RegisterPage() {
  const [message, setMessage] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    const result = await registerUser(values)
    setMessage(result.error?.message || 'Registration submitted.')
  }

  return (
    <div className="rounded-lg border border-line bg-white p-6 shadow-card">
      <h1 className="text-xl font-semibold text-navy-dark">Create an account</h1>
      <p className="mt-1 text-sm text-muted">Registration cannot assign administrator privileges from this form.</p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="block text-sm">
          Full name
          <input className="mt-1 w-full rounded-md border border-line px-3 py-2" {...register('name', { required: 'Name is required' })} />
          {errors.name ? <span className="text-xs text-danger">{errors.name.message}</span> : null}
        </label>
        <label className="block text-sm">
          Official email
          <input type="email" className="mt-1 w-full rounded-md border border-line px-3 py-2" {...register('email', { required: 'Email is required' })} />
          {errors.email ? <span className="text-xs text-danger">{errors.email.message}</span> : null}
        </label>
        <label className="block text-sm">
          Department
          <input className="mt-1 w-full rounded-md border border-line px-3 py-2" {...register('department', { required: 'Department is required' })} />
        </label>
        <label className="block text-sm">
          Password
          <input type="password" className="mt-1 w-full rounded-md border border-line px-3 py-2" {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Use at least 8 characters' } })} />
          {errors.password ? <span className="text-xs text-danger">{errors.password.message}</span> : null}
        </label>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          Submit registration
        </Button>
      </form>
      <Link className="mt-4 inline-block text-sm text-brand" to="/login">
        Back to sign in
      </Link>
    </div>
  )
}
