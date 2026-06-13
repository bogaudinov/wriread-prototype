import { useNavigate } from 'react-router-dom'
import { X, ShieldCheck, Calendar, Fingerprint, FileText, QrCode } from 'lucide-react'
import '../styles/get-certificate.css'

const FEATURES = [
  {
    icon: Calendar,
    title: 'Дата и время фиксации',
    desc: 'Точное время создания',
  },
  {
    icon: Fingerprint,
    title: 'Цифровой отпечаток (SHA-256)',
    desc: 'Подтверждение целостности записи',
  },
  {
    icon: FileText,
    title: 'PDF-сертификат',
    desc: 'Документ для скачивания и хранения',
  },
  {
    icon: QrCode,
    title: 'Проверка по QR и ссылке',
    desc: 'Быстрая проверка сертификата',
  },
]

export default function GetCertificate() {
  const navigate = useNavigate()

  return (
    <div className="gcert">
      {/* Dark overlay top area — tap to close */}
      <div className="gcert__backdrop" onClick={() => navigate(-1)} />

      {/* Sheet */}
      <div className="gcert__sheet">
        {/* Handle */}
        <div className="gcert__handle" />

        {/* Header */}
        <div className="gcert__head">
          <div className="gcert__head-icon">
            <ShieldCheck size={20} strokeWidth={1.5} />
          </div>
          <h1 className="gcert__title">Цифровой сертификат</h1>
          <p className="gcert__subtitle">Подтвердите авторство и зафиксируйте дату создания произведения в системе WriRead.</p>
        </div>

        {/* Features */}
        <p className="gcert__section-label">Что вы получите</p>


        <div className="gcert__features">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="gcert__feature">
              <div className="gcert__feature-icon">
                <Icon size={17} strokeWidth={1.5} />
              </div>
              <div className="gcert__feature-text">
                <span className="gcert__feature-title">{title}</span>
                <span className="gcert__feature-desc">{desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="gcert__note">
          <span>Данные фиксируются в системе WriRead и не могут быть изменены после создания сертификата.</span>
        </div>

        {/* CTA */}
        <button className="gcert__cta" onClick={() => navigate('/certificates/select')}>
          Выбрать произведение
        </button>
      </div>
    </div>
  )
}
