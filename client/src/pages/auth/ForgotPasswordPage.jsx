import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '../../components/common/Button'
import { requestPasswordReset, resetPassword } from '../../services/authService'

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState('')
  const [params] = useSearchParams()
  const token = params.get('token')
  const resetting = Boolean(token)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(values) {
    const result = resetting
      ? await resetPassword({ token, password: values.password })
      : await requestPasswordReset(values.email)
    const devLink = result.data?.resetToken ? ` Development reset link: /reset-password?token=${result.data.resetToken}` : ''
    setMessage(result.error?.message || (resetting ? 'Password reset. You can now sign in.' : `${result.data?.message || 'If an account exists, reset instructions will be sent.'}${devLink}`))
  }

  return (
    <div className="rounded-lg border border-line bg-white p-6 shadow-card">
      <h1 className="text-xl font-semibold text-navy-dark">{resetting ? 'Choose a new password' : 'Reset password'}</h1>
      <p className="mt-1 text-sm text-muted">{resetting ? 'Reset links expire after 30 minutes.' : 'Enter your email to request a secure reset link.'}</p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label className="block text-sm">
          {resetting ? 'New password' : 'Email'}
          <input
            type={resetting ? 'password' : 'email'}
            className="mt-1 w-full rounded-md border border-line px-3 py-2"
            {...register(resetting ? 'password' : 'email', resetting
              ? { required: 'Password is required', minLength: { value: 8, message: 'Use at least 8 characters' } }
              : { required: 'Email is required' })}
          />
          {errors.email || errors.password ? <span className="text-xs text-danger">{errors.email?.message || errors.password?.message}</span> : null}
        </label>
        {message ? <p className="text-sm text-muted">{message}</p> : null}
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {resetting ? 'Update password' : 'Request reset'}
        </Button>
      </form>
      <Link className="mt-4 inline-block text-sm text-brand" to="/login">
        Back to sign in
      </Link>
    </div>
  )
}
