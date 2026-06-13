import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, Heart, MessageSquare, Bookmark, MoreHorizontal, Link, ShieldCheck, Send, PenLine, ChevronDown, Compass, BookOpen, Flame } from 'lucide-react'
import BottomBar from '../components/BottomBar.jsx'
import BottomSheet from '../components/BottomSheet.jsx'
import CertSheet from '../components/CertSheet.jsx'
import { SkeletonPostCard } from '../components/Skeleton.jsx'
import { POSTS } from '../data/posts.js'
import { timeAgo } from '../utils/date.js'
import '../styles/feed.css'
import '../styles/copyright-sheet.css'

export default function Feed() {
  const navigate = useNavigate()
  const [activePost, setActivePost] = useState(null)
  const [certPost,   setCertPost]   = useState(null)
  const [filterOpen,     setFilterOpen]     = useState(false)
  const [feedFilter,     setFeedFilter]     = useState('Рекомендации')
  const [feedFilterOpen, setFeedFilterOpen] = useState(false)
  const [feedTab,        setFeedTab]        = useState('Все')
  const [activeGenres,   setActiveGenres]   = useState(GENRES)
  const [activeLangs,    setActiveLangs]    = useState(['Русский'])
  const [tabWidths,      setTabWidths]      = useState({ lenta: 0, podpisky: 0 })
  const lentaRef   = useRef(null)
  const podpiskyRef = useRef(null)
  const [liked,          setLiked]          = useState(new Set())
  const [saved,      setSaved]      = useState(new Set())
  const [loading,    setLoading]    = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (lentaRef.current && podpiskyRef.current) {
      setTabWidths({
        lenta: lentaRef.current.offsetWidth,
        podpisky: podpiskyRef.current.offsetWidth,
      })
    }
  }, [])

  function toggleLike(id) {
    setLiked(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
  }
  function toggleSave(id) {
    setSaved(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
  }

  const feedPosts = POSTS.filter(p => p.id <= 4).filter(p => activeGenres.includes(p.genre))

  return (
    <div className="feed" style={{ position: 'relative' }}>
      <header className="feed__top">
        <div className="feed__bar">
          <div className="feed__bar-tabs">
            <button
              ref={lentaRef}
              className={`feed__bar-tab ${feedTab === 'Все' ? 'is-active' : ''}`}
              onClick={() => setFeedTab('Все')}
              style={{ transform: feedTab === 'Подписки' ? `translateX(${tabWidths.podpisky}px)` : 'translateX(0)' }}
            >Все</button>
            <button
              ref={podpiskyRef}
              className={`feed__bar-tab ${feedTab === 'Подписки' ? 'is-active' : ''}`}
              onClick={() => setFeedTab('Подписки')}
              style={{ transform: feedTab === 'Подписки' ? `translateX(-${tabWidths.lenta}px)` : 'translateX(0)' }}
            >Подписки</button>
          </div>
          <div className="feed__bar-actions">
            <button className="feed__icon-btn" aria-label="Настройки ленты" onClick={() => setFilterOpen(true)}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="3" y1="15" x2="21" y2="15"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="feed__list">
        {loading ? (
          [0, 1, 2].map(i => <SkeletonPostCard key={i} />)
        ) : feedPosts.length === 0 ? (
          <FeedEmpty navigate={navigate} feedTab={feedTab} onResetFilters={() => setActiveGenres(GENRES)} />
        ) : (
          <>
            {feedPosts.map(p => (
              <PostCard
                key={p.id}
                post={p}
                navigate={navigate}
                isLiked={liked.has(p.id)}
                isSaved={saved.has(p.id)}
                onLike={() => toggleLike(p.id)}
                onSave={() => toggleSave(p.id)}
                onMoreClick={() => setActivePost(p.id)}
                onCertClick={() => setCertPost(p)}
              />
            ))}
            <div className="feed__end">Вы прочитали всё новое за сегодня ✦</div>
          </>
        )}
      </div>

      <BottomBar />

      {certPost && (
        <CertSheet post={certPost} onClose={() => setCertPost(null)} />
      )}

      {filterOpen && (
        <FilterSheet
          onClose={() => setFilterOpen(false)}
          genres={activeGenres}
          langs={activeLangs}
          onGenresChange={setActiveGenres}
          onLangsChange={setActiveLangs}
        />
      )}

      {activePost !== null && (() => {
        const post = POSTS.find(p => p.id === activePost)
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

function FeedEmpty({ navigate, feedTab, onResetFilters }) {
  if (feedTab === 'Подписки') {
    return (
      <div className="feed__empty">
        <div className="feed__empty-icon">
          <BookOpen size={32} strokeWidth={1.4} />
        </div>
        <h2 className="feed__empty-title">Нет публикаций</h2>
        <p className="feed__empty-sub">Подпишитесь на авторов — их новые работы будут появляться здесь</p>
        <button className="feed__empty-btn" onClick={() => navigate('/profile')}>
          Найти авторов
        </button>
      </div>
    )
  }

  return (
    <div className="feed__empty">
      <div className="feed__empty-icon">
        <Compass size={32} strokeWidth={1.4} />
      </div>
      <h2 className="feed__empty-title">Ничего не найдено</h2>
      <p className="feed__empty-sub">Попробуйте изменить фильтры жанров</p>
      <button className="feed__empty-btn" onClick={onResetFilters}>
        Сбросить фильтры
      </button>
    </div>
  )
}

function PostCard({ post, navigate, isLiked, isSaved, onLike, onSave, onMoreClick, onCertClick }) {
  return (
    <article className="post" onClick={() => navigate(`/post/${post.id}`)} style={{ cursor: 'pointer' }}>
      <div className="post__head">
        <div
          className={`post__avatar av-${post.id}`}
          onClick={e => { e.stopPropagation(); navigate(`/profile/${post.author}`) }}
          style={{ cursor: 'pointer' }}
        />
        <div className="post__meta">
          <div className="post__meta-row">
            <span
              className="post__author"
              onClick={e => { e.stopPropagation(); navigate(`/profile/${post.author}`) }}
              style={{ cursor: 'pointer' }}
            >{post.author}</span>
            <span className="post__genre">{post.genre}</span>
            <span className="post__time">{timeAgo(post.createdAt)}</span>
          </div>
        </div>
        <button
          className="post__more-btn"
          onClick={e => { e.stopPropagation(); onMoreClick() }}
        >
          <MoreHorizontal size={18} strokeWidth={1.6} />
        </button>
      </div>

      <div className="post__body">
        <div className="post__text">
          <h3 className="post__title">{post.title}</h3>
          {post.thumb && <div className={`post__thumb ${post.thumb}`} />}
          <p className="post__excerpt">{post.excerpt}</p>
        </div>
      </div>

      <div className="post__actions">
        <button
          className={`act ${isLiked ? 'act--active' : ''}`}
          onClick={e => { e.stopPropagation(); onLike() }}
        >
          <Heart size={20} strokeWidth={1.6} fill={isLiked ? 'currentColor' : 'none'} />
          <span>{post.likes + (isLiked ? 1 : 0)}</span>
        </button>
        <button className="act" onClick={e => e.stopPropagation()}>
          <MessageSquare size={20} strokeWidth={1.6} /><span>{post.comments}</span>
        </button>
        <button
          className={`act ${isSaved ? 'act--active' : ''}`}
          onClick={e => { e.stopPropagation(); onSave() }}
        >
          <Bookmark size={20} strokeWidth={1.6} fill={isSaved ? 'currentColor' : 'none'} />
          <span>{post.saves + (isSaved ? 1 : 0)}</span>
        </button>
        <button className="act" onClick={e => e.stopPropagation()}>
          <Send size={20} strokeWidth={1.6} /><span>{post.shares}</span>
        </button>
        {post.protected && (
          <button
            className="act post__shield-btn"
            onClick={e => { e.stopPropagation(); onCertClick() }}
          >
            <ShieldCheck size={20} strokeWidth={1.6} />
          </button>
        )}
      </div>
    </article>
  )
}

const GENRES = ['Рассказ', 'Стихи', 'Миниатюра', 'Эссе', 'Заметки', 'Роман', 'Публицистика', 'Дневник']
const LANGS  = ['Русский', 'English', 'Español', 'Français', 'Deutsch']

function FilterSheet({ onClose, genres, langs, onGenresChange, onLangsChange }) {
  function toggle(arr, setArr, val) {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val])
  }

  return (
    <BottomSheet onClose={onClose}>
      <BottomSheet.Title>Настройка ленты</BottomSheet.Title>
      <div className="feed__filter-section">
        <p className="feed__filter-label">Жанры</p>
        <div className="feed__filter-chips">
          {GENRES.map(g => (
            <button
              key={g}
              className={`feed__chip ${genres.includes(g) ? 'is-active' : ''}`}
              onClick={() => toggle(genres, onGenresChange, g)}
            >{g}</button>
          ))}
        </div>
      </div>
      <div className="feed__filter-section">
        <p className="feed__filter-label">Язык</p>
        <div className="feed__filter-chips">
          {LANGS.map(l => (
            <button
              key={l}
              className={`feed__chip ${langs.includes(l) ? 'is-active' : ''}`}
              onClick={() => toggle(langs, onLangsChange, l)}
            >{l}</button>
          ))}
        </div>
      </div>
    </BottomSheet>
  )
}
