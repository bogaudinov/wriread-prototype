import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, LifeBuoy, Plus } from 'lucide-react'
import { TICKETS } from '../data/support.js'
import { timeAgo } from '../utils/date.js'
import '../styles/support.css'

const STATUS_MAP = {
  open:    { label: 'Открыт',     cls: 'sup__status--open'    },
  working: { label: 'В работе',   cls: 'sup__status--working' },
  answer:  { label: 'Есть ответ', cls: 'sup__status--answer'  },
  closed:  { label: 'Закрыт',     cls: 'sup__status--closed'  },
}

export default function Support() {
  const navigate = useNavigate()
  const [tickets]  = useState([...TICKETS])

  return (
    <div className="sup">
      <header className="sup__header">
        <button className="sup__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="sup__title">Поддержка</span>
        <div style={{ minWidth: 40 }} />
      </header>

      {tickets.length > 0 ? (
        <div className="sup__scroll">
          <div className="sup__list">
            {tickets.map(t => {
              const st = STATUS_MAP[t.status] || STATUS_MAP.open
              return (
                <button
                  key={t.id}
                  className="sup__card"
                  onClick={() => navigate(`/support/${t.id}`)}
                >
                  <div className="sup__card-top">
                    <span className="sup__card-category">{t.category}</span>
                    <span className={`sup__status ${st.cls}`}>{st.label}</span>
                  </div>
                  <span className="sup__card-subject">{t.subject}</span>
                  <div className="sup__card-bottom">
                    <span className="sup__card-date">{timeAgo(t.createdAt)}</span>
                    <ChevronRight size={14} strokeWidth={1.8} className="sup__card-chevron" />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="sup__empty">
          <div className="sup__empty-icon">
            <LifeBuoy size={28} strokeWidth={1.5} />
          </div>
          <p className="sup__empty-title">Нет обращений</p>
          <p className="sup__empty-sub">Если возникнет вопрос или проблема — мы здесь</p>
        </div>
      )}

      <div className="sup__footer">
        <button className="sup__cta" onClick={() => navigate('/support/new')}>
          <Plus size={17} strokeWidth={2.2} />
          Создать обращение
        </button>
      </div>
    </div>
  )
}
