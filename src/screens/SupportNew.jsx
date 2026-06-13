import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronDown, Check, CheckCircle } from 'lucide-react'
import BottomSheet from '../components/BottomSheet.jsx'
import { addTicket } from '../data/support.js'
import '../styles/support-new.css'

const CATEGORIES = [
  'Технические проблемы',
  'Аккаунт и профиль',
  'Публикации и контент',
  'Цифровые сертификаты',
  'Жалобы и модерация',
  'Предложить идею',
  'Другое',
]

export default function SupportNew() {
  const navigate = useNavigate()
  const [category,  setCategory]  = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [subject,   setSubject]   = useState('')
  const [message,   setMessage]   = useState('')
  const [submitted, setSubmitted] = useState(false)

  const canSubmit = category && subject.trim() && message.trim()

  function handleSubmit() {
    if (!canSubmit) return
    addTicket({ category, subject: subject.trim() })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="snew snew--success">
        <header className="snew__header">
          <div style={{ minWidth: 40 }} />
          <span className="snew__title">Новое обращение</span>
          <div style={{ minWidth: 40 }} />
        </header>
        <div className="snew__success-body">
          <div className="snew__success-icon">
            <CheckCircle size={44} strokeWidth={1.3} />
          </div>
          <h2 className="snew__success-title">Обращение отправлено</h2>
          <p className="snew__success-sub">
            Мы ответим в течение 24 часов. Следить за статусом можно в разделе «Поддержка».
          </p>
          <button className="snew__success-btn" onClick={() => navigate('/support')}>
            К обращениям
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="snew">
      <header className="snew__header">
        <button className="snew__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="snew__title">Новое обращение</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="snew__scroll">

        <span className="snew__label">Категория</span>
        <button className="snew__picker" onClick={() => setSheetOpen(true)}>
          <span className={`snew__picker-value ${!category ? 'snew__picker-value--placeholder' : ''}`}>
            {category || 'Выберите категорию'}
          </span>
          <ChevronDown size={16} strokeWidth={1.8} className="snew__picker-icon" />
        </button>

        <span className="snew__label snew__label--spaced">Тема</span>
        <input
          className="snew__input"
          placeholder="Кратко опишите вопрос"
          value={subject}
          onChange={e => setSubject(e.target.value)}
          maxLength={100}
        />

        <span className="snew__label snew__label--spaced">Сообщение</span>
        <textarea
          className="snew__textarea"
          placeholder="Опишите подробнее..."
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={6}
        />

      </div>

      <div className="snew__footer">
        <button
          className={`snew__cta ${!canSubmit ? 'snew__cta--disabled' : ''}`}
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          Отправить обращение
        </button>
      </div>

      {sheetOpen && (
        <BottomSheet onClose={() => setSheetOpen(false)}>
          <BottomSheet.Title>Категория</BottomSheet.Title>
          <BottomSheet.Group>
            {CATEGORIES.map(cat => (
              <BottomSheet.Item
                key={cat}
                radio
                selected={category === cat}
                icon={<Check size={16} strokeWidth={2.5} />}
                onClick={() => { setCategory(cat); setSheetOpen(false) }}
              >
                {cat}
              </BottomSheet.Item>
            ))}
          </BottomSheet.Group>
        </BottomSheet>
      )}
    </div>
  )
}
