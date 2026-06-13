import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MessageSquare, Bookmark, Send, MoreHorizontal, Link, ShieldCheck } from 'lucide-react'
import BottomBar from '../components/BottomBar.jsx'
import BottomSheet from '../components/BottomSheet.jsx'
import CertSheet from '../components/CertSheet.jsx'
import { POSTS, BOOKMARKED_IDS } from '../data/posts.js'
import { timeAgo } from '../utils/date.js'
import '../styles/feed.css'
import '../styles/bookmarks.css'

const INITIAL = POSTS.filter(p => BOOKMARKED_IDS.includes(p.id))

export default function Bookmarks() {
  const navigate = useNavigate()
  const [posts,      setPosts]      = useState(INITIAL)
  const [activeTab,  setActiveTab]  = useState('Все')
  const [activePost, setActivePost] = useState(null)
  const [certPost,   setCertPost]   = useState(null)

  const genres   = ['Все', ...Array.from(new Set(posts.map(p => p.genre)))]
  const filtered = activeTab === 'Все' ? posts : posts.filter(p => p.genre === activeTab)

  function removeBookmark(id) {
    setPosts(prev => prev.filter(p => p.id !== id))
    if (filtered.length === 1) setActiveTab('Все')
  }

  return (
    <div className="bookmarks" style={{ position: 'relative' }}>
      <header className="bookmarks__header">
        <div className="bookmarks__top">
          <span className="logo bookmarks__title">
            Закладки
            <Bookmark size={22} strokeWidth={2} />
          </span>
        </div>
        <div className="bookmarks__tabs">
          {genres.map(g => (
            <button
              key={g}
              className={`bookmarks__tab ${activeTab === g ? 'is-active' : ''}`}
              onClick={() => setActiveTab(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </header>

      <div className="bookmarks__list">
        {filtered.length === 0 ? (
          <div className="bookmarks__empty">
            <Bookmark size={40} strokeWidth={1.4} />
            <p>Здесь появятся сохранённые публикации</p>
            <button className="bookmarks__empty-cta" onClick={() => navigate('/feed')}>
              Перейти в ленту
            </button>
          </div>
        ) : (
          filtered.map(p => (
            <article
              key={p.id}
              className="post"
              onClick={() => navigate(`/post/${p.id}`)}
              style={{ cursor: 'pointer' }}
            >
              <div className="post__head">
                <div
                  className={`post__avatar av-${p.id}`}
                  onClick={e => { e.stopPropagation(); navigate(`/profile/${p.author}`) }}
                  style={{ cursor: 'pointer' }}
                />
                <div className="post__meta">
                  <div className="post__meta-row">
                    <span
                      className="post__author"
                      onClick={e => { e.stopPropagation(); navigate(`/profile/${p.author}`) }}
                      style={{ cursor: 'pointer' }}
                    >{p.author}</span>
                    <span className="post__genre">{p.genre}</span>
                    <span className="post__time">{timeAgo(p.createdAt)}</span>
                  </div>
                </div>
                <button
                  className="post__more-btn"
                  onClick={e => { e.stopPropagation(); setActivePost(p.id) }}
                >
                  <MoreHorizontal size={18} strokeWidth={1.6} />
                </button>
              </div>

              <div className="post__body">
                <div className="post__text">
                  <h3 className="post__title">{p.title}</h3>
                  {p.thumb && <div className={`post__thumb ${p.thumb}`} />}
                  <p className="post__excerpt">{p.excerpt}</p>
                </div>
              </div>

              <div className="post__actions">
                <button className="act" onClick={e => e.stopPropagation()}>
                  <Heart size={18} strokeWidth={1.6} /><span>{p.likes}</span>
                </button>
                <button className="act" onClick={e => e.stopPropagation()}>
                  <MessageSquare size={18} strokeWidth={1.6} /><span>{p.comments}</span>
                </button>
                <button
                  className="act act--active"
                  onClick={e => { e.stopPropagation(); removeBookmark(p.id) }}
                >
                  <Bookmark size={18} strokeWidth={1.6} fill="currentColor" /><span>{p.saves}</span>
                </button>
                <button className="act" onClick={e => e.stopPropagation()}>
                  <Send size={18} strokeWidth={1.6} /><span>{p.shares}</span>
                </button>
                {p.protected && (
                  <button
                    className="act post__shield-btn"
                    onClick={e => { e.stopPropagation(); setCertPost(p) }}
                  >
                    <ShieldCheck size={18} strokeWidth={1.6} />
                  </button>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      <BottomBar />

      {certPost && <CertSheet post={certPost} onClose={() => setCertPost(null)} />}

      {activePost !== null && (() => {
        const post = posts.find(p => p.id === activePost)
        return (
          <BottomSheet onClose={() => setActivePost(null)}>
            <BottomSheet.Group>
              <BottomSheet.Item icon={<Link size={18} strokeWidth={1.6} />}>Копировать ссылку</BottomSheet.Item>
              <BottomSheet.Item icon={<Bookmark size={18} strokeWidth={1.6} />}>Сохранить в закладки</BottomSheet.Item>
            </BottomSheet.Group>
            {post?.protected && (
              <BottomSheet.Group>
                <BottomSheet.Item icon={<ShieldCheck size={18} strokeWidth={1.6} />}>Цифровой сертификат WriRead</BottomSheet.Item>
              </BottomSheet.Group>
            )}
          </BottomSheet>
        )
      })()}
    </div>
  )
}
