import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, FileText, Tag, User, AtSign, Calendar, Clock } from 'lucide-react'
import { getWork, UNCERTIFIED_WORKS } from '../data/certificates.js'
import { CURRENT_USER, getUser } from '../data/users.js'
import '../styles/certificate-confirm.css'

const FIXATION = {
  date: '4 июня 2026',
  time: '14:32:18 (UTC+3)',
}

function InfoCard({ rows }) {
  return (
    <div className="cc__card">
      {rows.map(({ icon: Icon, label, value }, i) => (
        <div key={label}>
          <div className="cc__row">
            <div className="cc__row-icon"><Icon size={15} strokeWidth={1.5} /></div>
            <div className="cc__row-body">
              <span className="cc__row-label">{label}</span>
              <span className="cc__row-value">{value}</span>
            </div>
          </div>
          {i < rows.length - 1 && <div className="cc__divider" />}
        </div>
      ))}
    </div>
  )
}

export default function CertificateConfirm() {
  const navigate = useNavigate()
  const { id }   = useParams()
  const work     = getWork(Number(id)) || UNCERTIFIED_WORKS[0]
  const author   = getUser(CURRENT_USER)

  return (
    <div className="cc">
      <header className="cc__header">
        <button className="cc__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="cc__title">Данные произведения</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="cc__scroll">

        <span className="cc__section-label">Произведение</span>
        <InfoCard rows={[
          { icon: FileText, label: 'Название', value: work.title },
          { icon: Tag,      label: 'Жанр',     value: work.genre },
        ]} />

        <span className="cc__section-label cc__section-label--spaced">Автор</span>
        <InfoCard rows={[
          { icon: User,   label: 'Имя',                  value: author.name     },
          { icon: AtSign, label: 'Пользователь WriRead',  value: author.username },
        ]} />

        <span className="cc__section-label cc__section-label--spaced">Дата и время фиксации</span>
        <InfoCard rows={[
          { icon: Calendar, label: 'Дата',  value: FIXATION.date },
          { icon: Clock,    label: 'Время', value: FIXATION.time },
        ]} />

        <p className="cc__note">
          После фиксации данные не могут быть изменены. Сертификат будет доступен в разделе «Цифровые сертификаты».
        </p>

      </div>

      <div className="cc__footer">
        <button className="cc__cta" onClick={() => navigate(`/certificates/processing/${id || 101}`)}>
          Издать сертификат
        </button>
      </div>
    </div>
  )
}
