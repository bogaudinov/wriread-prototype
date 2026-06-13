import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Download, Share2, Link, Calendar, Fingerprint, QrCode, FileText, Tag, User, AtSign, Check, ExternalLink } from 'lucide-react'
import { getCertificate } from '../data/certificates.js'
import '../styles/certificate-detail.css'

const LogoA = () => (
  <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="44" height="44" rx="11" fill="#1a1a1a"/>
    <text x="22" y="29" fontFamily="-apple-system,BlinkMacSystemFont,sans-serif" fontSize="15" fontWeight="700" fill="white" textAnchor="middle" letterSpacing="0.5">WR</text>
  </svg>
)

const HERO_GRADIENT = 'linear-gradient(135deg,rgba(29,78,216,0.14) 0%,transparent 48%,rgba(4,120,87,0.12) 100%)'

function QrPlaceholder({ size = 88 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
      <rect x="4"  y="4"  width="28" height="28" rx="3" fill="var(--ink)" />
      <rect x="8"  y="8"  width="20" height="20" rx="1" fill="white" />
      <rect x="12" y="12" width="12" height="12" rx="1" fill="var(--ink)" />
      <rect x="64" y="4"  width="28" height="28" rx="3" fill="var(--ink)" />
      <rect x="68" y="8"  width="20" height="20" rx="1" fill="white" />
      <rect x="72" y="12" width="12" height="12" rx="1" fill="var(--ink)" />
      <rect x="4"  y="64" width="28" height="28" rx="3" fill="var(--ink)" />
      <rect x="8"  y="68" width="20" height="20" rx="1" fill="white" />
      <rect x="12" y="72" width="12" height="12" rx="1" fill="var(--ink)" />
      <rect x="40" y="4"  width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="52" y="4"  width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="40" y="16" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="40" y="40" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="52" y="40" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="64" y="40" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="76" y="40" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="52" y="52" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="40" y="64" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="64" y="52" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="64" y="64" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="76" y="64" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="76" y="76" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="4"  y="40" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="16" y="40" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="4"  y="52" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="28" y="52" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="16" y="52" width="8" height="8" rx="1" fill="var(--ink)" />
      <rect x="28" y="40" width="8" height="8" rx="1" fill="var(--ink)" />
    </svg>
  )
}

export default function CertificateDetail() {
  const navigate = useNavigate()
  const { id }   = useParams()
  const cert     = getCertificate(id) || getCertificate(1)
  const [copied, setCopied] = useState(false)

  function copyLink() {
    navigator.clipboard?.writeText(`https://wriread.com/cert/${cert.certId.toLowerCase()}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shortSha  = cert.sha.slice(0, 18) + '...' + cert.sha.slice(-6)
  const verifyUrl = `wriread.com/cert/${cert.certId.toLowerCase()}`

  return (
    <div className="cdet">
      <header className="cdet__header">
        <button className="cdet__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="cdet__title">Сертификат</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="cdet__scroll">

        <div className="cdet__hero">
          <div style={{position:'absolute',inset:0,background:HERO_GRADIENT,borderRadius:20,pointerEvents:'none'}} />
          <div className="cdet__hero-top">
            <div className="cdet__hero-cert-img"><LogoA /></div>
            <div className="cdet__hero-brand-wrap">
              <span className="cdet__hero-brand">WriRead</span>
              <span className="cdet__hero-brand-sub">Certificate</span>
            </div>
          </div>
          <h1 className="cdet__hero-heading">
            Цифровой<br/>сертификат<br/>произведения
          </h1>
          <div className="cdet__hero-meta">
            <div className="cdet__hero-meta-item">
              <span className="cdet__hero-meta-label">Номер сертификата</span>
              <span className="cdet__hero-meta-value cdet__hero-meta-value--accent">{cert.certId}</span>
            </div>
            <div className="cdet__hero-meta-item">
              <span className="cdet__hero-meta-label">Дата и время создания</span>
              <span className="cdet__hero-meta-value">{cert.date}, {cert.time}</span>
            </div>
          </div>
          <p className="cdet__hero-desc">
            Настоящий цифровой сертификат подтверждает, что в системе WriRead на указанную дату и время были зафиксированы сведения о произведении.
          </p>
        </div>

        <div className="cdet__actions">
          <button className="cdet__action" onClick={copyLink}>
            <div className="cdet__action-icon">
              {copied ? <Check size={18} strokeWidth={2} /> : <Link size={18} strokeWidth={1.6} />}
            </div>
            <span>Ссылка</span>
          </button>
          <button className="cdet__action">
            <div className="cdet__action-icon"><Share2 size={18} strokeWidth={1.6} /></div>
            <span>Отправить</span>
          </button>
          <button className="cdet__action">
            <div className="cdet__action-icon"><QrCode size={18} strokeWidth={1.6} /></div>
            <span>QR-код</span>
          </button>
          <button className="cdet__action">
            <div className="cdet__action-icon"><Download size={18} strokeWidth={1.6} /></div>
            <span>PDF</span>
          </button>
        </div>

        <div className="cdet__section-label">Сведения о произведении</div>
        <div className="cdet__card">
          <div className="cdet__row">
            <div className="cdet__row-icon"><FileText size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Название произведения</span>
              <span className="cdet__row-value">{cert.title}</span>
            </div>
          </div>
          <div className="cdet__divider" />
          <div className="cdet__row">
            <div className="cdet__row-icon"><Tag size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Тип произведения</span>
              <span className="cdet__row-value">{cert.genre}</span>
            </div>
          </div>
          {cert.postId && (
            <>
              <div className="cdet__divider" />
              <button className="cdet__row cdet__row--link" onClick={() => navigate(`/post/${cert.postId}`)}>
                <div className="cdet__row-icon"><ExternalLink size={15} strokeWidth={1.5} /></div>
                <div className="cdet__row-body">
                  <span className="cdet__row-label">Публикация</span>
                  <span className="cdet__row-value cdet__row-value--accent">Открыть пост</span>
                </div>
              </button>
            </>
          )}
        </div>

        <div className="cdet__section-label">Сведения об авторе</div>
        <div className="cdet__card">
          <div className="cdet__row">
            <div className="cdet__row-icon"><User size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Автор</span>
              <span className="cdet__row-value">{cert.author}</span>
            </div>
          </div>
          <div className="cdet__divider" />
          <div className="cdet__row">
            <div className="cdet__row-icon"><AtSign size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Имя пользователя</span>
              <span className="cdet__row-value">@{cert.username}</span>
            </div>
          </div>
        </div>

        <div className="cdet__section-label">Цифровые данные</div>
        <div className="cdet__card">
          <div className="cdet__row">
            <div className="cdet__row-icon"><Calendar size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Дата и время фиксации</span>
              <span className="cdet__row-value">{cert.date}, {cert.time}</span>
            </div>
          </div>
          <div className="cdet__divider" />
          <div className="cdet__row">
            <div className="cdet__row-icon"><Fingerprint size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Цифровой отпечаток (SHA-256)</span>
              <span className="cdet__row-value cdet__row-value--mono">{shortSha}</span>
            </div>
          </div>
          <div className="cdet__divider" />
          <div className="cdet__row">
            <div className="cdet__row-icon"><QrCode size={15} strokeWidth={1.5} /></div>
            <div className="cdet__row-body">
              <span className="cdet__row-label">Ссылка для проверки</span>
              <span className="cdet__row-value cdet__row-value--link">{verifyUrl}</span>
            </div>
          </div>
        </div>

        <div className="cdet__qr-wrap">
          <div className="cdet__qr-card">
            <div className="cdet__qr-box"><QrPlaceholder size={88} /></div>
            <div className="cdet__qr-text">
              <span className="cdet__qr-title">Проверка по QR-коду</span>
              <span className="cdet__qr-sub">Отсканируйте для проверки подлинности</span>
            </div>
          </div>
        </div>

        <button className="cdet__download-btn">
          <Download size={17} strokeWidth={2} />
          <span>Скачать цифровой сертификат PDF</span>
        </button>

      </div>
    </div>
  )
}
