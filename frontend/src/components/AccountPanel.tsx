import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, api } from '../api/client'
import { useI18n } from '../i18n'

const MIN_PASSWORD_LENGTH = 12

function errorText(t: ReturnType<typeof useI18n>['t'], err: unknown): string {
  const message = err instanceof Error ? err.message : String(err)
  if (message === 'auth.locked') {
    const minutes = Math.max(1, Math.ceil(((err instanceof ApiError && err.retryAfter) || 60) / 60))
    return t('auth.locked', { count: minutes })
  }
  if (message === 'auth.wrongPassword' || message === 'auth.passwordTooShort') return t(message)
  return message
}

/**
 * The account's own settings: change the password, and make the recovery
 * codes that "Forgotten password?" on the login page asks for. Both ask for
 * the current password again, so a browser left open can't be used to take
 * the account (DEVLOG "Step 3u.124").
 */
export function AccountPanel() {
  const { t } = useI18n()
  const [codesLeft, setCodesLeft] = useState<number | null>(null)

  // --- Change password
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [pwBusy, setPwBusy] = useState(false)
  const [pwError, setPwError] = useState<string | null>(null)
  const [pwDone, setPwDone] = useState(false)

  // --- Recovery codes
  const [codesPassword, setCodesPassword] = useState('')
  const [codes, setCodes] = useState<string[] | null>(null)
  const [codesBusy, setCodesBusy] = useState(false)
  const [codesError, setCodesError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    api
      .authMe()
      .then((me) => setCodesLeft(me.recovery_codes_left))
      .catch(() => setCodesLeft(null))
  }, [])

  const mismatch = confirm.length > 0 && next !== confirm
  const tooShort = next.length > 0 && next.length < MIN_PASSWORD_LENGTH
  const pwReady = current !== '' && next.length >= MIN_PASSWORD_LENGTH && next === confirm

  async function changePassword(event: FormEvent) {
    event.preventDefault()
    if (!pwReady) return
    setPwBusy(true)
    setPwError(null)
    setPwDone(false)
    try {
      await api.changePassword(current, next)
      setCurrent('')
      setNext('')
      setConfirm('')
      setPwDone(true)
    } catch (err) {
      setPwError(errorText(t, err))
    } finally {
      setPwBusy(false)
    }
  }

  async function makeCodes(event: FormEvent) {
    event.preventDefault()
    if (!codesPassword) return
    setCodesBusy(true)
    setCodesError(null)
    setCopied(false)
    try {
      const result = await api.newRecoveryCodes(codesPassword)
      setCodes(result.codes)
      setCodesLeft(result.codes.length)
      setCodesPassword('')
    } catch (err) {
      setCodesError(errorText(t, err))
    } finally {
      setCodesBusy(false)
    }
  }

  async function copyCodes() {
    if (!codes) return
    try {
      await navigator.clipboard.writeText(codes.join('\n'))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <div className="card">
        <h2>{t('account.password.title')}</h2>
        <p className="muted section-desc">{t('account.password.description')}</p>

        {pwError && (
          <div className="notice error" role="alert">
            {pwError}
          </div>
        )}
        {pwDone && <div className="notice success">{t('account.password.done')}</div>}

        <form className="account-form" onSubmit={changePassword} noValidate>
          <div className="field">
            <label htmlFor="account-current">{t('account.currentPassword')}</label>
            <input
              id="account-current"
              type="password"
              autoComplete="current-password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              disabled={pwBusy}
            />
          </div>
          <div className="field">
            <label htmlFor="account-new">{t('auth.newPassword')}</label>
            <input
              id="account-new"
              type="password"
              autoComplete="new-password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
              disabled={pwBusy}
            />
            {tooShort && <span className="muted login-hint">{t('auth.passwordTooShort')}</span>}
          </div>
          <div className="field">
            <label htmlFor="account-confirm">{t('auth.confirmPassword')}</label>
            <input
              id="account-confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              disabled={pwBusy}
            />
            {mismatch && <span className="muted login-hint">{t('auth.passwordMismatch')}</span>}
          </div>
          <button type="submit" className="primary" disabled={pwBusy || !pwReady}>
            {pwBusy ? t('common.saving') : t('account.password.submit')}
          </button>
        </form>
      </div>

      <div className="card">
        <h2>{t('account.recovery.title')}</h2>
        <p className="muted section-desc">{t('account.recovery.description')}</p>

        {codesLeft !== null && !codes && (
          <p className={codesLeft === 0 ? 'notice error' : 'muted'}>
            {codesLeft === 0 ? t('account.recovery.none') : t('account.recovery.left', { count: codesLeft })}
          </p>
        )}

        {codes && (
          <div className="notice success">
            <p>{t('account.recovery.shownOnce')}</p>
            <pre className="recovery-codes">{codes.join('\n')}</pre>
            <button type="button" onClick={() => void copyCodes()}>
              {copied ? t('account.recovery.copied') : t('account.recovery.copy')}
            </button>
          </div>
        )}

        {codesError && (
          <div className="notice error" role="alert">
            {codesError}
          </div>
        )}

        <form className="account-form" onSubmit={makeCodes} noValidate>
          <div className="field">
            <label htmlFor="account-codes-password">{t('account.currentPassword')}</label>
            <input
              id="account-codes-password"
              type="password"
              autoComplete="current-password"
              value={codesPassword}
              onChange={(e) => setCodesPassword(e.target.value)}
              disabled={codesBusy}
            />
          </div>
          <button type="submit" disabled={codesBusy || !codesPassword}>
            {codesBusy ? t('common.saving') : t('account.recovery.generate')}
          </button>
          {codesLeft !== null && codesLeft > 0 && (
            <span className="muted login-hint">{t('account.recovery.replaces')}</span>
          )}
        </form>
      </div>
    </>
  )
}
