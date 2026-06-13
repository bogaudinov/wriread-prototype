import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, User, Lock, Globe, Sun,
  MessageCircle, Info, LogOut, ShieldCheck,
} from 'lucide-react'
import BottomBar from '../components/BottomBar.jsx'
import { CURRENT_USER, getUser } from '../data/users.js'
import '../styles/settings.css'

const THEME_LABELS  = { light: 'Светлая', dark: 'Тёмная', system: 'Системная' }
const LANG_LABELS   = { ru: 'Русский', en: 'English', tr: 'Türkçe', es: 'Español', fr: 'Français', zh: '中文', ar: 'العربية', fa: 'فارسی', de: 'Deutsch' }

export default function Settings() {
  const navigate  = useNavigate()
  const user      = getUser(CURRENT_USER)
  const themeKey  = localStorage.getItem('theme')    || 'light'
  const langKey   = localStorage.getItem('language') || 'ru'
  const themeLabel = THEME_LABELS[themeKey]  || 'Светлая'
  const langLabel  = LANG_LABELS[langKey]    || 'Русский'

  return (
    <div className="settings">
      <header className="settings__header">
        <button className="settings__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="settings__title">Центр управления</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="settings__scroll">

        <button className="settings__user-card" onClick={() => navigate('/profile/edit')}>
          <div className="settings__user-avatar" />
          <div className="settings__user-info">
            <span className="settings__user-name">{user.name}</span>
            <span className="settings__user-handle">@{user.username}</span>
            <span className="settings__user-bio">{user.bio}</span>
          </div>
          <ChevronRight size={16} strokeWidth={1.8} />
        </button>

        <div className="settings__section">
          <span className="settings__section-label">Аккаунт</span>
          <div className="settings__group">
            <SettingsRow icon={<User size={17} strokeWidth={1.6} />}  label="Имя пользователя" value={user.username} onClick={() => navigate('/settings/username')} />
            <SettingsRow icon={<Lock size={17} strokeWidth={1.6} />}  label="Пароль"            value="Изменить"      onClick={() => navigate('/settings/password')} />
          </div>
        </div>

        <div className="settings__section">
          <span className="settings__section-label">Интерфейс</span>
          <div className="settings__group">
            <SettingsRow icon={<Globe size={17} strokeWidth={1.6} />} label="Язык"  value={langLabel}  onClick={() => navigate('/settings/language')} />
            <SettingsRow icon={<Sun size={17} strokeWidth={1.6} />}   label="Тема"  value={themeLabel} onClick={() => navigate('/settings/theme')} />
          </div>
        </div>

        <div className="settings__section">
          <span className="settings__section-label">Сертификаты</span>
          <div className="settings__group">
            <SettingsRow icon={<ShieldCheck size={17} strokeWidth={1.6} />} label="Сертификаты" value="Управление" onClick={() => navigate('/certificates')} />
          </div>
        </div>

        <div className="settings__section">
          <span className="settings__section-label">Прочее</span>
          <div className="settings__group">
            <SettingsRow icon={<MessageCircle size={17} strokeWidth={1.6} />} label="Поддержка"    value="Написать"     onClick={() => navigate('/support')} />
            <SettingsRow icon={<Info size={17} strokeWidth={1.6} />}          label="О приложении" value="Версия 1.0.0" onClick={() => navigate('/about')} />
          </div>
        </div>

        <button className="settings__logout" onClick={() => navigate('/login')}>
          <LogOut size={17} strokeWidth={1.6} />
          <span>Выйти из аккаунта</span>
        </button>

      </div>

      <BottomBar />
    </div>
  )
}

function SettingsRow({ icon, label, value, chevron = true, onClick }) {
  return (
    <button className="settings__row" onClick={onClick}>
      <span className="settings__row-icon">{icon}</span>
      <span className="settings__row-label">{label}</span>
      <span className="settings__row-value">{value}</span>
      {chevron && <ChevronRight size={16} strokeWidth={1.8} />}
    </button>
  )
}
