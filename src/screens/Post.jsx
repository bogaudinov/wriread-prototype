import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, Bookmark, Heart, MessageSquare, ShieldCheck, Send, ArrowUp } from 'lucide-react'
import CertSheet from '../components/CertSheet.jsx'
import { getPost, COMMENTS as ALL_COMMENTS } from '../data/posts.js'
import { CURRENT_USER } from '../data/users.js'
import { timeAgo } from '../utils/date.js'
import '../styles/post.css'

export default function Post() {
  const navigate  = useNavigate()
  const { id }    = useParams()
  const POST      = getPost(id) || getPost(1)
  const SEED_COMMENTS = ALL_COMMENTS[POST.id] || []

  const [comment,       setComment]       = useState('')
  const [certOpen,      setCertOpen]      = useState(false)
  const [liked,         setLiked]         = useState(false)
  const [saved,         setSaved]         = useState(false)
  const [addedComments, setAddedComments] = useState([])

  const allComments = [...SEED_COMMENTS, ...addedComments]

  function handleSendComment() {
    if (!comment.trim()) return
    setAddedComments(prev => [...prev, {
      id: Date.now(),
      author: 'elle_writer',
      avatar: 'av-1',
      createdAt: new Date().toISOString(),
      text: comment.trim(),
    }])
    setComment('')
  }

  return (
    <div className="post-screen" style={{ position: 'relative' }}>
      <header className="ps__header">
        <button className="ps__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={24} strokeWidth={2} />
        </button>
        <span className="ps__logo">{POST.genre}</span>
        <div className="ps__header-actions">
          <button className="ps__action"><Bookmark size={22} strokeWidth={1.7} /></button>
        </div>
      </header>

      <div className="ps__body">
        <div className="ps__author-row">
          <div className="ps__avatar" />
          <div className="ps__author-info">
            <div className="ps__author-name-row">
              <span className="ps__author-name" onClick={() => navigate(`/profile/${POST.author}`)} style={{ cursor: 'pointer' }}>{POST.author}</span>
              <span className="ps__author-meta">{timeAgo(POST.createdAt)}</span>
            </div>
          </div>
          {POST.author !== CURRENT_USER && (
            <button className="ps__follow">Подписаться</button>
          )}
        </div>

        <h1 className="ps__title">{POST.title}</h1>

        {POST.cover && (
          <div className="ps__cover">
            <img src={POST.cover} alt="" />
          </div>
        )}

        <div className="ps__text">
          {POST.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <div className="ps__actions">
          <button className={`act ${liked ? 'act--active' : ''}`} onClick={() => setLiked(v => !v)}>
            <Heart size={20} strokeWidth={1.6} fill={liked ? 'currentColor' : 'none'} />
            <span>{POST.likes + (liked ? 1 : 0)}</span>
          </button>
          <button className="act"><MessageSquare size={20} strokeWidth={1.6} /><span>{POST.comments + addedComments.length}</span></button>
          <button className={`act ${saved ? 'act--active' : ''}`} onClick={() => setSaved(v => !v)}>
            <Bookmark size={20} strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
            <span>{POST.saves + (saved ? 1 : 0)}</span>
          </button>
          <button className="act"><Send size={20} strokeWidth={1.6} /><span>{POST.shares}</span></button>
          {POST.protected && (
            <button className="act post__shield-btn" onClick={() => setCertOpen(true)}>
              <ShieldCheck size={20} strokeWidth={1.6} />
            </button>
          )}
        </div>

        <div className="ps__comments">
          {allComments.length === 0 && (
            <div className="ps__empty">
              <MessageSquare size={28} strokeWidth={1.4} className="ps__empty-icon" />
              <p className="ps__empty-title">Нет комментариев</p>
              <p className="ps__empty-sub">Будьте первым, кто оставит отклик</p>
            </div>
          )}
          {allComments.map((c) => (
            <div key={c.id} className="comment">
              <div className={`comment__avatar ${c.avatar || ''}`} />
              <div className="comment__body">
                <div className="comment__head">
                  <span className="comment__name">{c.author}</span>
                  <span className="comment__time">{timeAgo(c.createdAt)}</span>
                </div>
                <p className="comment__text">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {certOpen && <CertSheet post={POST} onClose={() => setCertOpen(false)} />}

      <div className="ps__input-bar">
        <div className="ps__input-wrap">
          <div className="ps__input-avatar" />
          <textarea
            className="ps__input"
            placeholder="Написать комментарий..."
            rows="1"
            value={comment}
            onChange={(e) => {
              setComment(e.target.value)
              e.target.style.height = 'auto'
              e.target.style.height = e.target.scrollHeight + 'px'
            }}
          />
          <button
            className={`ps__send ${comment.length > 0 ? 'is-visible' : ''}`}
            onClick={handleSendComment}
          >
            <ArrowUp size={16} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </div>
  )
}

function Act({ icon, n }) {
  return (
    <button className="act">{icon}<span>{n}</span></button>
  )
}
