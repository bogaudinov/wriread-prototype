import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import '../styles/settings-screens.css'

function getStrength(pwd) {
  if (!pwd) return 0
  let s = 0
  if (pwd.length >= 8)  s++
  if (/[A-Z]/.test(pwd)) s++
  if (/[0-9]/.test(pwd)) s++
  if (/[^A-Za-z0-9]/.test(pwd)) s++
  return s
}

const STRENGTH_LABELS = ['', 'Слабый', 'Средний', 'Хороший', 'Сильный']

function PasswordField({ label, value, onChange, placeholder }) {
  const [show, setShow] = useState(false)
  return (
    <div className="sset__field">
      {label && <label className="sset__label">{label}</label>}
      <div className="sset__input-wrap">
        <input
          className="sset__input sset__input--with-btn"
          type={show ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />
        <button className="sset__input-btn" onClick={() => setShow(s => !s)}>
          {show ? <EyeOff size={18} strokeWidth={1.6} /> : <Eye size={18} strokeWidth={1.6} />}
        </button>
      </div>
    </div>
  )
}

export default function ChangePassword() {
  const navigate = useNavigate()
  const [current, setCurrent] = useState('')
  const [next, setNext]       = useState('')
  const [confirm, setConfirm] = useState('')

  const strength = getStrength(next)
  const match    = next && confirm && next === confirm
  const mismatch = confirm && next !== confirm
  const canSave  = current && next.length >= 8 && match

  return (
    <div className="sset">
      <header className="sset__header">
        <button className="sset__cancel" onClick={() => navigate(-1)}>
          Отмена
        </button>
        <span className="sset__title">Пароль</span>
        <button
          className="sset__done"
          onClick={() => navigate(-1)}
          disabled={!canSave}
        >
          Готово
        </button>
      </header>

      <div className="sset__scroll">
        <PasswordField
          label="Текущий пароль"
          value={current}
          onChange={setCurrent}
          placeholder="Введите текущий пароль"
        />

        <PasswordField
          label="Новый пароль"
          value={next}
          onChange={setNext}
          placeholder="Минимум 8 символов"
        />
        {next.length > 0 && (
          <div className="sset__strength-wrap">
            <div className="sset__strength">
              {[1,2,3,4].map(i => (
                <div
                  key={i}
                  className={`sset__strength-bar${strength >= i ? ` s${strength}` : ''}`}
                />
              ))}
            </div>
            {strength > 0 && (
              <p className="sset__hint">{STRENGTH_LABELS[strength]}</p>
            )}
          </div>
        )}

        <PasswordField
          label="Повторите пароль"
          value={confirm}
          onChange={setConfirm}
          placeholder="Повторите новый пароль"
        />
        {mismatch && <p className="sset__hint sset__hint--error">Пароли не совпадают</p>}
        {match    && <p className="sset__hint sset__hint--ok">Пароли совпадают</p>}
      </div>
    </div>
  )
}
