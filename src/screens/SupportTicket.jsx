import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Send } from 'lucide-react'
import { timeAgo } from '../utils/date.js'
import '../styles/support-ticket.css'

const TICKETS = {
  1: {
    category: 'Технические проблемы',
    subject: 'Не загружается обложка произведения',
    createdAt: '2026-06-03T12:00:00',
    status: 'answer',
    message: 'Здравствуйте! При загрузке обложки для произведения «Тишина после дождя» появляется ошибка. Пробовал несколько раз — не получается.',
    messages: [
      {
        from: 'support',
        text: 'Здравствуйте! Спасибо, что обратились к нам. Мы проверили ваш аккаунт — на нашей стороне всё в порядке. Попробуйте очистить кэш приложения и повторить попытку. Если проблема не исчезнет, пришлите скриншот ошибки.',
        createdAt: '2026-06-03T16:45:00',
      },
    ],
  },
  2: {
    category: 'Цифровые сертификаты',
    subject: 'Сертификат не отображается в списке',
    createdAt: '2026-06-01T12:00:00',
    status: 'closed',
    message: 'Выпустил сертификат для произведения «Письма никому», но он не появился в разделе «Цифровые сертификаты». Прошло уже несколько часов.',
    messages: [
      {
        from: 'support',
        text: 'Добрый день! Сертификат был успешно создан — он появился в системе с небольшой задержкой из-за нагрузки на сервер. Сейчас он должен отображаться в вашем списке. Проверьте, пожалуйста.',
        createdAt: '2026-06-01T13:30:00',
      },
      {
        from: 'user',
        text: 'Спасибо, теперь всё отображается!',
        createdAt: '2026-06-01T13:47:00',
      },
    ],
  },
  3: {
    category: 'Предложить идею',
    subject: 'Добавить экспорт в EPUB',
    createdAt: '2026-05-28T12:00:00',
    status: 'open',
    message: 'Было бы здорово добавить возможность экспортировать произведения в формат EPUB для чтения на e-reader устройствах. Думаю, многим авторам это было бы полезно.',
    messages: [],
  },
}

const STATUS_MAP = {
  open:    { label: 'Открыт',     cls: 'st__status--open' },
  working: { label: 'В работе',   cls: 'st__status--working' },
  answer:  { label: 'Есть ответ', cls: 'st__status--answer' },
  closed:  { label: 'Закрыт',     cls: 'st__status--closed' },
}

export default function SupportTicket() {
  const navigate = useNavigate()
  const { id }   = useParams()
  const ticket   = TICKETS[Number(id)] || TICKETS[1]
  const status   = STATUS_MAP[ticket.status]

  const [messages, setMessages] = useState(ticket.messages)
  const [reply,    setReply]    = useState('')

  function handleSend() {
    if (!reply.trim()) return
    setMessages(m => [...m, { from: 'user', text: reply.trim(), createdAt: new Date().toISOString() }])
    setReply('')
  }

  return (
    <div className="st">
      <header className="st__header">
        <button className="st__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="st__header-title">Обращение</span>
        <div style={{ minWidth: 40 }} />
      </header>

      <div className="st__scroll">

        {/* Meta */}
        <div className="st__meta">
          <div className="st__meta-top">
            <span className="st__meta-category">{ticket.category}</span>
            <span className={`st__status ${status.cls}`}>{status.label}</span>
          </div>
          <p className="st__meta-subject">{ticket.subject}</p>
          <p className="st__meta-message">{ticket.message}</p>
          <span className="st__meta-date">{timeAgo(ticket.createdAt)}</span>
        </div>

        {/* Messages */}
        {messages.length > 0 && (
          <div className="st__messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`st__msg ${msg.from === 'user' ? 'st__msg--user' : 'st__msg--support'}`}
              >
                {msg.from === 'support' && (
                  <div className="st__avatar">WR</div>
                )}
                <div className="st__bubble">
                  <p className="st__bubble-text">{msg.text}</p>
                  <span className="st__bubble-time">{timeAgo(msg.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {ticket.status === 'closed' ? (
        <div className="st__closed-note">
          <span>Обращение закрыто</span>
        </div>
      ) : (
        <div className="st__reply">
          <input
            className="st__reply-input"
            placeholder="Написать ответ..."
            value={reply}
            onChange={e => setReply(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            className={`st__reply-send ${!reply.trim() ? 'st__reply-send--off' : ''}`}
            onClick={handleSend}
            disabled={!reply.trim()}
          >
            <Send size={17} strokeWidth={1.8} />
          </button>
        </div>
      )}
    </div>
  )
}
