import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus, ShieldCheck } from 'lucide-react'
import BottomBar from '../components/BottomBar.jsx'
import { CERTIFICATES } from '../data/certificates.js'
import '../styles/certificates.css'

function CertIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
      <rect width="40" height="40" rx="10" fill="#1a1a1a"/>
      <text x="20" y="26" fontFamily="-apple-system,BlinkMacSystemFont,sans-serif" fontSize="13" fontWeight="700" fill="white" textAnchor="middle" letterSpacing="0.5">WR</text>
    </svg>
  )
}

function HeroC() {
  return (
    <div className="hero-c">
      <div className="hero-c__gradient" />
      <div className="hero-c__top">
        <div className="hero-c__shield-wrap">
          <ShieldCheck size={20} strokeWidth={1.5} />
        </div>
        <div className="hero-c__brand">
          <span className="hero-c__brand-name">WriRead</span>
          <span className="hero-c__brand-sub">Certificate</span>
        </div>
      </div>
      <h2 className="hero-c__title">
        Цифровой<br/>сертификат<br/>произведения
      </h2>
      <div className="hero-c__footer">
        <span className="hero-c__sub">Подтверждайте авторство и защищайте свои произведения. Сертификат фиксирует дату и время создания в системе WriRead.</span>
      </div>
    </div>
  )
}

export default function Certificates() {
  const navigate = useNavigate()

  return (
    <div className="certs">
      <header className="certs__header">
        <button className="certs__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="certs__title">Цифровые сертификаты</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="certs__scroll">
        <HeroC />

        <button className="certs__create-btn" onClick={() => navigate('/certificates/create')}>
          <Plus size={17} strokeWidth={2.4} />
          <span>Создать сертификат</span>
        </button>

        <div className="certs__section">
          <span className="certs__section-label">Мои сертификаты</span>
        </div>

        <div className="certs__list">
          {CERTIFICATES.length === 0 ? (
            <div className="certs__empty">
              <ShieldCheck size={32} strokeWidth={1.4} className="certs__empty-icon" />
              <p className="certs__empty-title">Нет сертификатов</p>
              <p className="certs__empty-sub">Защитите своё произведение — создайте первый сертификат</p>
            </div>
          ) : CERTIFICATES.map(c => (
            <button key={c.id} className="cert" onClick={() => navigate(`/certificates/${c.id}`)}>
              <div className="cert__icon"><CertIcon /></div>
              <div className="cert__info">
                <span className="cert__name">{c.title}</span>
                <span className="cert__id">{c.certId}</span>
              </div>
              <ChevronRight size={14} strokeWidth={1.8} className="cert__chevron" />
            </button>
          ))}
        </div>
      </div>

      <BottomBar />
    </div>
  )
}
