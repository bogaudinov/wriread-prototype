import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, ArrowLeft, Mail, Check } from 'lucide-react'
import '../styles/register.css'
import '../styles/login.css'
import '../styles/forgot.css'

export default function ForgotPassword() {
  const [email, setEmail]   = useState('')
  const [sent,  setSent]    = useState(false)
  const [timer, setTimer]   = useState(0)
  const navigate = useNavigate()

  const isValid = email.includes('@') && email.includes('.')

  function handleSubmit(e) {
    e.preventDefault()
    if (!isValid) return
    setSent(true)
    startTimer()
  }

  function startTimer() {
    setTimer(60)
    const tick = setInterval(() => {
      setTimer(t => {
        if (t <= 1) { clearInterval(tick); return 0 }
        return t - 1
      })
    }, 1000)
  }

  function handleResend() {
    if (timer > 0) return
    startTimer()
  }

  if (sent) {
    return (
      <div className="register forgot">
        <Link className="reg__back" to="/login" aria-label="Назад">
          <ChevronLeft size={24} strokeWidth={2} />
        </Link>

        <div className="forgot__success">
          <div className="forgot__success-icon">
            <Check size={28} strokeWidth={2.5} />
          </div>
          <h1 className="reg__title" style={{ marginTop: 0 }}>Письмо отправлено</h1>
          <p className="reg__subtitle">
            Мы отправили инструкции на <strong>{email}</strong>. Проверьте почту и перейдите по ссылке.
          </p>
          <p className="forgot__note">Не забудьте проверить папку «Спам».</p>
        </div>

        <button className="btn btn--primary" onClick={() => navigate('/login')}>
          Вернуться к входу
        </button>

        <button
          className="forgot__resend"
          onClick={handleResend}
          disabled={timer > 0}
        >
          {timer > 0
            ? `Отправить повторно через ${timer} с`
            : 'Не получили? Отправить повторно'}
        </button>
      </div>
    )
  }

  return (
    <div className="register forgot">
      <Link className="reg__back" to="/login" aria-label="Назад">
        <ChevronLeft size={24} strokeWidth={2} />
      </Link>

      <header className="reg__brand">
        <div className="logo reg__logo">WriRead</div>
        <p className="reg__tagline">Место, где живут истории</p>
      </header>

      <h1 className="reg__title">Восстановление пароля</h1>
      <p className="reg__subtitle">
        Введите email, который вы использовали при регистрации. Мы отправим вам ссылку для сброса пароля.
      </p>

      <form className="reg__form" onSubmit={handleSubmit}>
        <div className="field">
          <label className="field__label" htmlFor="email">Email</label>
          <div className="input-wrap">
            <span className="input__icon"><Mail size={20} strokeWidth={1.6} /></span>
            <input
              id="email"
              className="input input--with-icon"
              type="email"
              inputMode="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <button className="btn btn--primary" type="submit" disabled={!isValid} style={{ opacity: isValid ? 1 : 0.45 }}>
          Отправить ссылку
        </button>
      </form>

      <div className="divider">или</div>

      <button className="btn btn--ghost" onClick={() => navigate('/login')}>
        <ArrowLeft size={20} strokeWidth={1.8} /> Вернуться к входу
      </button>
    </div>
  )
}
