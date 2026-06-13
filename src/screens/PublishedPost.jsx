import { useNavigate, useLocation } from 'react-router-dom'
import { X, MoreHorizontal, Check, ShieldCheck, Calendar, Fingerprint, FileText } from 'lucide-react'
import '../styles/published-post.css'

export default function PublishedPost() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const state     = location.state || {}
  const postId     = state.postId || 1
  const postTitle  = state.title  || 'Когда тишина громче слов'
  const postGenre  = state.genre  || 'Рассказ'
  const postExcerpt = state.body
    ? state.body.slice(0, 120) + (state.body.length > 120 ? '…' : '')
    : 'Иногда одно молчание может сказать больше, чем тысячи произнесённых фраз. Мы боимся тишины, не замечая, что в ней — ответы…'

  return (
    <div className="pub">
      <div className="pub__scroll">

        <div className="pub__topbar">
          <button className="pub__close" onClick={() => navigate('/feed')}>
            <X size={22} strokeWidth={2} />
          </button>
        </div>

        <div className="pub__hero">
          <Sparkles />
          <div className="pub__check">
            <Check size={30} strokeWidth={2.5} />
          </div>
          <h1 className="pub__title">Ваша запись опубликована!</h1>
          <p className="pub__sub">Спасибо, что делитесь своими мыслями.<br />Вы вдохновляете других.</p>
        </div>

        <div className="pub__preview">
          <div className="pub__preview-meta">
            <div className="pub__preview-avatar av-1" />
            <span className="pub__preview-author">elle_writer</span>
            <span className="pub__preview-time">Только что</span>
          </div>
          <div className="pub__preview-body">
            <div className="pub__preview-text">
              <p className="pub__preview-genre">{postGenre}</p>
              <h3 className="pub__preview-title">{postTitle}</h3>
              <p className="pub__preview-excerpt">{postExcerpt}</p>
            </div>
          </div>
        </div>

        <div className="pub__share">
          <p className="pub__share-label">Поделитесь своей записью</p>
          <div className="pub__share-row">
            <ShareBtn icon={<LinkIcon />} label="Копировать" />
            <ShareBtn icon={<InstagramIcon />} label="Instagram" />
            <ShareBtn icon={<TelegramIcon />} label="Telegram" />
            <ShareBtn icon={<XTwitterIcon />} label="X (Twitter)" />
            <ShareBtn icon={<MoreHorizontal size={22} strokeWidth={1.8} />} label="Ещё" />
          </div>
        </div>

        <div className="pub__cr">
          <div className="pub__cr-head">
            <div className="pub__cr-icon">
              <ShieldCheck size={18} strokeWidth={1.5} />
            </div>
            <h3 className="pub__cr-title">Зафиксируйте<br/>авторство</h3>
          </div>
          <p className="pub__cr-desc">Цифровой сертификат WriRead подтверждает дату создания и авторство произведения.</p>
          <ul className="pub__cr-list">
            <li className="pub__cr-item"><Calendar size={14} strokeWidth={1.5} className="pub__cr-feat-icon" />Дата и время фиксации</li>
            <li className="pub__cr-item"><Fingerprint size={14} strokeWidth={1.5} className="pub__cr-feat-icon" />Цифровой отпечаток SHA-256</li>
            <li className="pub__cr-item"><FileText size={14} strokeWidth={1.5} className="pub__cr-feat-icon" />PDF-сертификат</li>
          </ul>
          <button
            className="pub__cr-btn pub__cr-btn--ghost"
            onClick={() => navigate('/certificates/confirm/101')}
          >
            Выпустить сертификат
          </button>
        </div>

        <div style={{ height: 16 }} />
      </div>

      <div className="pub__footer">
        <button className="pub__footer-btn pub__footer-btn--primary" onClick={() => navigate(`/post/${postId}`)}>
          Перейти к записи
        </button>
        <button className="pub__footer-link" onClick={() => navigate('/create')}>
          Создать ещё одну запись
        </button>
      </div>
    </div>
  )
}

function ShareBtn({ icon, label }) {
  return (
    <button className="pub__share-btn">
      <span className="pub__share-icon">{icon}</span>
      <span className="pub__share-label-text">{label}</span>
    </button>
  )
}

function Star({ cx, cy, r, opacity }) {
  const i = r * 0.25
  return (
    <path
      d={`M${cx},${cy-r} L${cx+i},${cy-i} L${cx+r},${cy} L${cx+i},${cy+i} L${cx},${cy+r} L${cx-i},${cy+i} L${cx-r},${cy} L${cx-i},${cy-i}Z`}
      fill="#c8b89a"
      opacity={opacity}
    />
  )
}

function Sparkles() {
  return (
    <svg className="pub__sparkles" viewBox="0 0 280 120" fill="none" aria-hidden>
      <Star cx={95}  cy={10} r={7}   opacity={0.65} />
      <Star cx={182} cy={8}  r={5.5} opacity={0.5}  />
      <Star cx={200} cy={50} r={5}   opacity={0.45} />
      <Star cx={88}  cy={76} r={4.5} opacity={0.4}  />
    </svg>
  )
}

function LinkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}
function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z"/>
    </svg>
  )
}
function TelegramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm4.64 6.8-1.68 7.92c-.12.56-.46.7-.94.43l-2.6-1.92-1.25 1.2c-.14.14-.26.26-.52.26l.18-2.62 4.72-4.26c.2-.18-.04-.28-.32-.1L7.4 14.3l-2.54-.8c-.55-.17-.56-.55.12-.82l9.92-3.82c.46-.17.86.1.74.94Z"/>
    </svg>
  )
}
function XTwitterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}
