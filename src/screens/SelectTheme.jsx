import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Check, Sun, Moon } from 'lucide-react'
import '../styles/settings-screens.css'

const THEMES = [
  { id: 'light',  name: 'Светлая',   desc: 'Всегда светлая тема' },
  { id: 'dark',   name: 'Тёмная',    desc: 'Всегда тёмная тема' },
  { id: 'system', name: 'Системная', desc: 'Тема зависит от настроек устройства' },
]

function applyTheme(id) {
  localStorage.setItem('theme', id)
  if (id === 'system') {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    document.documentElement.classList.toggle('dark', isDark)
  } else {
    document.documentElement.classList.toggle('dark', id === 'dark')
  }
}

function ThemePreview({ type }) {
  if (type === 'system') {
    return (
      <div className="sset__tp sset__tp--system">
        <div className="sset__tp-half sset__tp-half--light"><Sun size={11} strokeWidth={1.5} /></div>
        <div className="sset__tp-half sset__tp-half--dark"><Moon size={11} strokeWidth={1.5} /></div>
      </div>
    )
  }
  return (
    <div className={`sset__tp sset__tp--${type}`}>
      <div className="sset__tp-nav">
        <div className="sset__tp-nav-dot" /><div className="sset__tp-nav-dot" /><div className="sset__tp-nav-dot" />
      </div>
      <div className="sset__tp-body">
        <div className="sset__tp-lines">
          <div className="sset__tp-line sset__tp-line--h" />
          <div className="sset__tp-line" />
          <div className="sset__tp-line sset__tp-line--s" />
        </div>
        <div className="sset__tp-img" />
      </div>
    </div>
  )
}

function WRIcon({ color }) {
  return (
    <svg width="36" height="22" viewBox="0 0 46 28" fill="none">
      <path d="M1 4L8 24L13.5 11L19 24L26 4" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M32 4V24" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
      <path d="M32 4H40Q45 4 45 10Q45 16 40 16H32L44 24" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}

function AppPreview({ type }) {
  const iconColor = type === 'dark' ? '#c8c0b0' : '#3a3630'
  return (
    <div className={`sset__ap sset__ap--${type}`}>
      <div className="sset__ap-header">
        <span className="sset__ap-logo">WriRead</span>
      </div>
      <div className="sset__ap-post-title" />
      <div className="sset__ap-post-title sset__ap-post-title--s" />
      <div className="sset__ap-icon-wrap">
        <WRIcon color={iconColor} />
      </div>
      <div className="sset__ap-body">
        <div className="sset__ap-line" />
        <div className="sset__ap-line" />
        <div className="sset__ap-line sset__ap-line--s" />
        <div className="sset__ap-line" />
        <div className="sset__ap-line sset__ap-line--s" />
      </div>
    </div>
  )
}

export default function SelectTheme() {
  const navigate  = useNavigate()
  const [selected, setSelected] = useState(() => localStorage.getItem('theme') || 'light')
  const saved     = localStorage.getItem('theme') || 'light'
  const changed   = selected !== saved

  function handleDone() {
    applyTheme(selected)
    navigate(-1)
  }

  return (
    <div className="sset">
      <header className="sset__header">
        <button className="sset__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="sset__title">Тема</span>
        <button className="sset__done" onClick={handleDone} disabled={!changed}>
          Готово
        </button>
      </header>

      <div className="sset__scroll">

        <p className="sset__block-label">Темы</p>
        <div className="sset__theme-cards">
          {THEMES.map(theme => {
            const active = selected === theme.id
            return (
              <button
                key={theme.id}
                className={`sset__theme-card ${active ? 'is-active' : ''}`}
                onClick={() => setSelected(theme.id)}
              >
                <ThemePreview type={theme.id} />
                <div className="sset__theme-info">
                  <div className="sset__theme-name">{theme.name}</div>
                  <div className="sset__theme-desc">{theme.desc}</div>
                </div>
                <div className={`sset__theme-radio ${active ? 'is-active' : ''}`}>
                  {active && <Check size={12} strokeWidth={3} />}
                </div>
              </button>
            )
          })}
        </div>

        <p className="sset__block-label sset__block-label--spaced">Превью</p>
        <p className="sset__section-desc">Так приложение выглядит при выбранной теме.</p>
        <div className="sset__app-previews">
          <AppPreview type="light" />
          <AppPreview type="dark" />
        </div>

        <div className="sset__theme-banner">
          <div className="sset__theme-banner-icon"><Sun size={16} strokeWidth={1.6} /></div>
          <p className="sset__theme-banner-text">
            Системная тема будет меняться автоматически в соответствии с настройками вашего устройства.
          </p>
        </div>

      </div>
    </div>
  )
}
