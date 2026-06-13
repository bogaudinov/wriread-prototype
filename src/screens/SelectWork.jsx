import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ShieldCheck, Check } from 'lucide-react'
import { UNCERTIFIED_WORKS, CERTIFICATES } from '../data/certificates.js'
import '../styles/select-work.css'

const GENRE_COLOR = {
  'Рассказ':       'var(--tag-1)',
  'Стихи':         'var(--tag-3)',
  'Стихотворение': 'var(--tag-3)',
  'Поэзия':        'var(--tag-3)',
  'Миниатюра':     'var(--tag-2)',
  'Эссе':          'var(--tag-4)',
  'Заметки':       'var(--tag-4)',
  'Другое':        'var(--bg-input)',
}

function GenreTag({ genre }) {
  return (
    <div
      className="sw__genre"
      style={{ background: GENRE_COLOR[genre] || 'var(--bg-input)' }}
    />
  )
}

export default function SelectWork() {
  const navigate   = useNavigate()
  const [selected, setSelected] = useState(null)

  return (
    <div className="sw">
      <header className="sw__header">
        <button className="sw__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="sw__title">Выберите произведение</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="sw__scroll">

        <span className="sw__section-label">Мои произведения</span>
        <div className="sw__list">
          {UNCERTIFIED_WORKS.length === 0 ? (
            <div className="sw__empty">
              <p className="sw__empty-title">Все произведения защищены</p>
              <p className="sw__empty-sub">Напишите что-нибудь новое, чтобы создать сертификат</p>
            </div>
          ) : UNCERTIFIED_WORKS.map(w => (
            <button
              key={w.id}
              className={`sw__row${selected === w.id ? ' selected' : ''}`}
              onClick={() => setSelected(w.id)}
            >
              <GenreTag genre={w.genre} />
              <div className="sw__info">
                <span className="sw__name">{w.title}</span>
                <span className="sw__meta">{w.genre} · {w.date}</span>
              </div>
              <div className={`sw__radio${selected === w.id ? ' active' : ''}`}>
                {selected === w.id && <Check size={12} strokeWidth={2.5} />}
              </div>
            </button>
          ))}
        </div>

        <span className="sw__section-label sw__section-label--spaced">Уже защищены</span>
        <div className="sw__list sw__list--muted">
          {CERTIFICATES.map(c => (
            <div key={c.id} className="sw__row sw__row--certified">
              <GenreTag genre={c.genre} />
              <div className="sw__info">
                <span className="sw__name">{c.title}</span>
                <span className="sw__meta">{c.certId}</span>
              </div>
              <ShieldCheck size={15} strokeWidth={1.5} className="sw__shield" />
            </div>
          ))}
        </div>

      </div>

      <div className="sw__footer">
        <button
          className={`sw__cta${selected ? ' active' : ''}`}
          disabled={!selected}
          onClick={() => selected && navigate(`/certificates/confirm/${selected}`)}
        >
          Продолжить
        </button>
      </div>
    </div>
  )
}
