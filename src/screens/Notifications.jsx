import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Star, Bell } from 'lucide-react'
import BottomBar from '../components/BottomBar.jsx'
import { NOTIFICATIONS } from '../data/notifications.js'
import { timeAgo } from '../utils/date.js'
import '../styles/notifications.css'

const FILTERS = ['Все', 'Подписки', 'Комментарии']

export default function Notifications() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('Все')

  return (
    <div className="notif">
      <header className="notif__header">
        <span className="logo notif__logo">
          Уведомления
          <Bell size={22} strokeWidth={2} />
        </span>
        <div className="notif__filters">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`notif__filter ${filter === f ? 'is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <div className="notif__scroll">
        {NOTIFICATIONS.new.length === 0 && NOTIFICATIONS.past.length === 0 ? (
          <div className="notif__empty">
            <Bell size={32} strokeWidth={1.4} className="notif__empty-icon" />
            <p className="notif__empty-title">Нет уведомлений</p>
            <p className="notif__empty-sub">Здесь появятся лайки, комментарии и новые подписчики</p>
          </div>
        ) : (
          <>
            <div className="notif__section-label">Новые</div>
            {NOTIFICATIONS.new.map((n) => <NotifItem key={n.id} item={n} navigate={navigate} />)}

            <div className="notif__section-label notif__section-label--past">Прошлые</div>
            {NOTIFICATIONS.past.map((n) => <NotifItem key={n.id} item={n} navigate={navigate} />)}
          </>
        )}
      </div>

      <BottomBar />
    </div>
  )
}

function NotifItem({ item, navigate }) {
  function handleClick() {
    if (item.type === 'follow') {
      navigate(`/profile/${item.username}`)
    } else if (item.postId) {
      navigate(`/post/${item.postId}`)
    }
  }

  function handleAvatarClick(e) {
    e.stopPropagation()
    if (item.username && item.type !== 'system') {
      navigate(`/profile/${item.username}`)
    }
  }

  const isClickable = item.type === 'follow' || !!item.postId

  return (
    <div
      className={`notif__item ${item.type === 'system' ? 'notif__item--system' : ''}`}
      onClick={handleClick}
      style={{ cursor: isClickable ? 'pointer' : 'default' }}
    >
      {item.type === 'system'
        ? <div className="notif__system-icon"><Star size={18} strokeWidth={1.6} /></div>
        : <div className={`notif__avatar ${item.avatar}`} onClick={handleAvatarClick} style={{ cursor: 'pointer' }} />
      }

      <div className="notif__body">
        <div className="notif__meta">
          {item.type !== 'system' && <span className="notif__username">{item.username}</span>}
          <span className="notif__time">{timeAgo(item.createdAt)}</span>
        </div>
        <p className="notif__text">
          {item.text}
          {item.post && <span className="notif__post-name"> «{item.post}»</span>}
        </p>
      </div>

      {item.thumb && <div className={`notif__thumb ${item.thumb}`} />}
    </div>
  )
}
