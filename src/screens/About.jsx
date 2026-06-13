import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ShieldCheck, BookOpen, ExternalLink } from 'lucide-react'

import '../styles/about.css'

const APP_VERSION = '1.0.0'

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="about">
      <header className="about__header">
        <button className="about__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="about__title">О приложении</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="about__scroll">

        <div className="about__hero">
          <div className="about__logo-wrap">
            <span className="about__logo">WriRead</span>
          </div>
          <span className="about__version">Версия {APP_VERSION}</span>
        </div>

        <p className="about__tagline">Место, где живут истории</p>

        <div className="about__section">
          <span className="about__section-label">О сервисе</span>
          <div className="about__card">
            <p className="about__desc">
              WriRead — платформа для авторов и читателей, где каждое произведение может быть защищено цифровым сертификатом. Мы создаём пространство для вдохновения, творчества и подлинного авторства.
            </p>
          </div>
        </div>

        <div className="about__section">
          <span className="about__section-label">Правовые документы</span>
          <div className="about__group">
            <button className="about__row">
              <BookOpen size={17} strokeWidth={1.6} className="about__row-icon" />
              <span className="about__row-label">Пользовательское соглашение</span>
              <ExternalLink size={14} strokeWidth={1.6} className="about__row-chevron" />
            </button>
            <button className="about__row">
              <ShieldCheck size={17} strokeWidth={1.6} className="about__row-icon" />
              <span className="about__row-label">Политика конфиденциальности</span>
              <ExternalLink size={14} strokeWidth={1.6} className="about__row-chevron" />
            </button>
          </div>
        </div>

        <p className="about__copy">© 2026 WriRead. Все права защищены.</p>

      </div>
    </div>
  )
}
