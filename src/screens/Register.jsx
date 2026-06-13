import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Eye, EyeOff } from 'lucide-react'
import '../styles/register.css'

export default function Register() {
  const [email, setEmail] = useState('')
  const [pwd, setPwd] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const navigate = useNavigate()

  const strength = scorePassword(pwd)

  return (
    <div className="register">
      <button className="reg__back" aria-label="Назад">
        <ChevronLeft size={24} strokeWidth={2} />
      </button>

      <header className="reg__brand">
        <div className="logo reg__logo">WriRead</div>
        <p className="reg__tagline">Место, где живут истории</p>
      </header>

      <h1 className="reg__title">Создайте аккаунт</h1>
      <p className="reg__subtitle">
        Зарегистрируйтесь, чтобы публиковать произведения, сохранять их и общаться
        с другими авторами.
      </p>

      <form className="reg__form" onSubmit={(e) => { e.preventDefault(); navigate('/feed') }}>
        <div className="field">
          <label className="field__label" htmlFor="email">Email</label>
          <div className="input-wrap">
            <input
              id="email"
              className="input"
              type="email"
              inputMode="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="pwd">Пароль</label>
          <div className="input-wrap">
            <input
              id="pwd"
              className="input"
              type={showPwd ? 'text' : 'password'}
              placeholder="Введите пароль"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
            />
            <button
              type="button"
              className="input__action"
              onClick={() => setShowPwd((s) => !s)}
              aria-label={showPwd ? 'Скрыть пароль' : 'Показать пароль'}
            >
              {showPwd
                ? <EyeOff size={22} strokeWidth={1.6} />
                : <Eye size={22} strokeWidth={1.6} />
              }
            </button>
          </div>

          <div className="pwd-meter">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`pwd-meter__bar ${i < strength ? 'is-on' : ''}`} />
            ))}
          </div>
          <p className="pwd-hint">Пароль должен содержать не менее 8 символов</p>
        </div>

        <button className="btn btn--primary" type="submit">
          Зарегистрироваться
        </button>
      </form>

      <div className="divider">или</div>

      <div className="oauth-stack">
        <button className="btn btn--ghost"><GoogleIcon /> Продолжить с Google</button>
        <button className="btn btn--ghost"><AppleIcon /> Продолжить с Apple</button>
      </div>

      <p className="foot-link">
        Уже есть аккаунт? <Link to="/login"><b>Войти</b></Link>
      </p>
    </div>
  )
}

function scorePassword(p) {
  let s = 0
  if (p.length >= 8) s++
  if (/[A-ZА-Я]/.test(p) && /[a-zа-я]/.test(p)) s++
  if (/\d/.test(p)) s++
  if (/[^\w\s]/.test(p)) s++
  return s
}

/* ===== Бренд-иконки (нет в Lucide) ===== */
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.5 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2-1.9 3.3-4.7 3.3-7.8Z" />
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.6-2.8Z" />
      <path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.3 9.1 5.4 12 5.4Z" />
    </svg>
  )
}
function AppleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.9-.8-3.1-.8-1.6 0-3 .9-3.8 2.4-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1 2.8-2.1c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.7ZM14.2 5.6c.6-.8 1-1.9.9-3-.9.1-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2-.5 2.7-1.3Z" />
    </svg>
  )
}
