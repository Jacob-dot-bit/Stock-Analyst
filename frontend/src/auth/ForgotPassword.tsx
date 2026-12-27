import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, api } from '../api/client'
import { useI18n } from '../i18n'

// Backend codes (backend/app/auth/service.py) this form knows how to explain.
const KNOWN_ERRORS = new Set(['auth.invalidRecovery', 'auth.passwordTooShort', 'auth.notConfigured'])
const MIN_PASSWORD_LENGTH = 12

interface Props {
  onDone: () => void | Promise<void>
  onCancel: () => void
}

/**
 * "Forgotten password": one recovery code (made in Settings > Account, or with
 * `python -m app.auth recovery-codes`) and, when it is on, the 6-digit code.
 * The backend logs in on success, so this ends in the app.
 */
export function ForgotPassword({ onDone, onCancel }: Props) {
  const { t } = useI18n()
  const [username, setUsername] = useState('')
  const [recoveryCode, setRecoveryCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [code, setCode] = useState('')
  // Asked for only once the backend says so, as on the login form.
  const [needsCode, setNeedsCode] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const codeInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (needsCode) codeInput.current?.focus()
  }, [needsCode])

  const mismatch = confirm.length > 0 && password !== confirm
  const tooShort = password.length > 0 && password.length < MIN_PASSWORD_LENGTH
  const ready =
    username.trim() !== '' &&
    recoveryCode.trim() !== '' &&
    password.length >= MIN_PASSWORD_LENGTH &&
    password === confirm &&
    (!needsCode || code.length === 6)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!ready) return
    setBusy(true)
    setError(null)
    try {
      await api.resetPassword(username.trim(), recoveryCode.trim(), password, needsCode ? code : undefined)
      setPassword('')
      setConfirm('')
      await onDone()
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      if (message === 'auth.totpRequired') {
        setError(null)
        setNeedsCode(true)
        setCode('')
      } else if (message === 'auth.locked') {
        const minutes = Math.max(1, Math.ceil(((err instanceof ApiError && err.retryAfter) || 60) / 60))
        setError(t('auth.locked', { count: minutes }))
      } else if (KNOWN_ERRORS.has(message)) {
        setError(t(message))
        setCode('')
      } else {
        setError(t('auth.unreachable', { detail: message }))
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card login-card" onSubmit={submit} noValidate>
      <h1>{t('auth.forgot.title')}</h1>
      <p className="muted">{t('auth.forgot.subtitle')}</p>

      {error && (
        <div className="notice error" role="alert">
          {error}
        </div>
      )}

      <div className="field">
        <label htmlFor="reset-username">{t('auth.username')}</label>
        <input
          id="reset-username"
          name="username"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          autoFocus
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={busy || needsCode}
        />
      </div>

      <div className="field">
        <label htmlFor="reset-recovery">{t('auth.forgot.recoveryCode')}</label>
        <input
          id="reset-recovery"
          name="recovery-code"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="xxxx-xxxx-xxxx-xxxx"
          required
          value={recoveryCode}
          onChange={(e) => setRecoveryCode(e.target.value)}
          disabled={busy || needsCode}
        />
        <span className="muted login-hint">{t('auth.forgot.recoveryHint')}</span>
      </div>

      <div className="field">
        <label htmlFor="reset-password">{t('auth.newPassword')}</label>
        <input
          id="reset-password"
          name="new-password"
          type="password"
          autoComplete="new-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={busy || needsCode}
        />
        {tooShort && <span className="muted login-hint">{t('auth.passwordTooShort')}</span>}
      </div>

      <div className="field">
        <label htmlFor="reset-confirm">{t('auth.confirmPassword')}</label>
        <input
          id="reset-confirm"
          name="confirm-password"
          type="password"
          autoComplete="new-password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          disabled={busy || needsCode}
        />
        {mismatch && <span className="muted login-hint">{t('auth.passwordMismatch')}</span>}
      </div>

      {needsCode && (
        <div className="field">
          <label htmlFor="reset-code">{t('auth.code')}</label>
          <input
            id="reset-code"
            ref={codeInput}
            name="code"
            autoComplete="one-time-code"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            disabled={busy}
          />
          <span className="muted login-hint">{t('auth.codeHint')}</span>
        </div>
      )}

      <button type="submit" className="primary" disabled={busy || !ready}>
        {busy ? t('common.saving') : t('auth.forgot.submit')}
      </button>

      <button type="button" className="link" onClick={onCancel} disabled={busy}>
        {t('auth.forgot.backToLogin')}
      </button>
    </form>
  )
}
