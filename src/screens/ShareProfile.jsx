import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import '../styles/share-profile.css'

const CARD_STYLES = [
  { id: 'beige' },
  { id: 'white' },
  { id: 'stone' },
  { id: 'dark'  },
]

export default function ShareProfile() {
  const navigate   = useNavigate()
  const [cardStyle, setCardStyle] = useState('beige')

  return (
    <div className={`share share--${cardStyle}`}>

      {/* ─── Card area ─── */}
      <div className="share__card-area">
        <div className="share__card">
          <div className="share__qr-wrap">
            <div className="share__card-avatar" />
            <div className="share__qr">
              <QRCode />
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom panel ─── */}
      <div className="share__panel">

        <div className="share__panel-header">
          <button className="share__close" onClick={() => navigate(-1)}>
            <X size={20} strokeWidth={2} />
          </button>
          <span className="share__panel-title">QR-код</span>
          <div style={{ width: 36 }} />
        </div>

        <div className="share__styles">
          {CARD_STYLES.map(s => (
            <button
              key={s.id}
              className={`share__style-swatch swatch--${s.id} ${cardStyle === s.id ? 'is-active' : ''}`}
              onClick={() => setCardStyle(s.id)}
            >
              <MiniQR />
            </button>
          ))}
        </div>

        <button className="share__cta">
          Поделиться
        </button>

      </div>
    </div>
  )
}

function MiniQR() {
  const c  = 'rgba(20,16,10,0.85)'
  const bg = 'rgba(255,255,255,0.92)'
  return (
    <div style={{ background: bg, borderRadius: 5, padding: 4, display: 'flex' }}>
      <svg width="20" height="20" viewBox="0 0 10 10" fill={c} aria-hidden>
        <rect x="0.5" y="0.5" width="3" height="3" rx="0.4" fill="none" stroke={c} strokeWidth="0.7"/>
        <rect x="1.3" y="1.3" width="1.4" height="1.4" rx="0.2"/>
        <rect x="6.5" y="0.5" width="3" height="3" rx="0.4" fill="none" stroke={c} strokeWidth="0.7"/>
        <rect x="7.3" y="1.3" width="1.4" height="1.4" rx="0.2"/>
        <rect x="0.5" y="6.5" width="3" height="3" rx="0.4" fill="none" stroke={c} strokeWidth="0.7"/>
        <rect x="1.3" y="7.3" width="1.4" height="1.4" rx="0.2"/>
        <rect x="4.5" y="0.8" width="1" height="1" rx="0.15"/>
        <rect x="5.7" y="0.8" width="1" height="1" rx="0.15"/>
        <rect x="4.5" y="2"   width="1" height="1" rx="0.15"/>
        <rect x="4.5" y="4.5" width="1" height="1" rx="0.15"/>
        <rect x="5.7" y="4.5" width="1" height="1" rx="0.15"/>
        <rect x="6.9" y="4.5" width="1" height="1" rx="0.15"/>
        <rect x="8.1" y="4.5" width="1" height="1" rx="0.15"/>
        <rect x="4.5" y="5.7" width="1" height="1" rx="0.15"/>
        <rect x="6.9" y="5.7" width="1" height="1" rx="0.15"/>
        <rect x="0.8" y="4.5" width="1" height="1" rx="0.15"/>
        <rect x="2"   y="4.5" width="1" height="1" rx="0.15"/>
        <rect x="0.8" y="5.7" width="1" height="1" rx="0.15"/>
        <rect x="5.7" y="6.9" width="1" height="1" rx="0.15"/>
        <rect x="8.1" y="6.9" width="1" height="1" rx="0.15"/>
        <rect x="4.5" y="8.1" width="1" height="1" rx="0.15"/>
        <rect x="6.9" y="8.1" width="1" height="1" rx="0.15"/>
      </svg>
    </div>
  )
}

function QRCode() {
  return (
    <svg width="220" height="220" viewBox="0 0 100 100" fill="currentColor">
      <rect x="5"  y="5"  width="28" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="4"/>
      <rect x="12" y="12" width="14" height="14" rx="1"/>
      <rect x="67" y="5"  width="28" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="4"/>
      <rect x="74" y="12" width="14" height="14" rx="1"/>
      <rect x="5"  y="67" width="28" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="4"/>
      <rect x="12" y="74" width="14" height="14" rx="1"/>
      <rect x="43" y="5"  width="6" height="6"/><rect x="51" y="5"  width="6" height="6"/>
      <rect x="43" y="13" width="6" height="6"/><rect x="51" y="13" width="6" height="6"/>
      <rect x="43" y="21" width="6" height="6"/>
      <rect x="5"  y="43" width="6" height="6"/><rect x="13" y="43" width="6" height="6"/>
      <rect x="21" y="43" width="6" height="6"/><rect x="5"  y="51" width="6" height="6"/>
      <rect x="13" y="51" width="6" height="6"/><rect x="21" y="51" width="6" height="6"/>
      <rect x="43" y="43" width="6" height="6"/><rect x="51" y="43" width="6" height="6"/>
      <rect x="59" y="43" width="6" height="6"/><rect x="67" y="43" width="6" height="6"/>
      <rect x="75" y="43" width="6" height="6"/><rect x="83" y="43" width="6" height="6"/>
      <rect x="43" y="51" width="6" height="6"/><rect x="59" y="51" width="6" height="6"/>
      <rect x="75" y="51" width="6" height="6"/>
      <rect x="43" y="59" width="6" height="6"/><rect x="51" y="59" width="6" height="6"/>
      <rect x="67" y="59" width="6" height="6"/><rect x="83" y="59" width="6" height="6"/>
      <rect x="43" y="67" width="6" height="6"/><rect x="59" y="67" width="6" height="6"/>
      <rect x="67" y="67" width="6" height="6"/><rect x="75" y="67" width="6" height="6"/>
      <rect x="43" y="75" width="6" height="6"/><rect x="51" y="75" width="6" height="6"/>
      <rect x="59" y="75" width="6" height="6"/><rect x="75" y="75" width="6" height="6"/>
      <rect x="43" y="83" width="6" height="6"/><rect x="67" y="83" width="6" height="6"/>
      <rect x="83" y="83" width="6" height="6"/>
    </svg>
  )
}
