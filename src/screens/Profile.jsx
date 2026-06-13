import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Share2, Menu, Heart, MessageSquare, Bookmark, MoreHorizontal,
  PenLine, Link, Pin, Trash2, ExternalLink, ShieldCheck, Send, UserMinus,
  ChevronLeft, QrCode, CircleEllipsis,
} from 'lucide-react'
import BottomBar from '../components/BottomBar.jsx'
import BottomSheet from '../components/BottomSheet.jsx'
import CopyrightSheet from '../components/CopyrightSheet.jsx'
import CertSheet from '../components/CertSheet.jsx'
import { getUser, CURRENT_USER } from '../data/users.js'
import { getPostsByAuthor } from '../data/posts.js'
import { timeAgo } from '../utils/date.js'
import '../styles/profile.css'
import '../styles/copyright-sheet.css'

const TABS = ['Публикации', 'Закладки', 'Черновик']

export default function Profile() {
  const navigate = useNavigate()
  const { username } = useParams()
  const isOwnProfile = !username || username === CURRENT_USER

  const profileUsername = username || CURRENT_USER
  const AUTHOR = getUser(profileUsername) || getUser(CURRENT_USER)
  const POSTS  = getPostsByAuthor(AUTHOR.username)

  const [tab,             setTab]             = useState('Публикации')
  const [subscribed,      setSubscribed]      = useState(false)
  const [showUnsubSheet,  setShowUnsubSheet]  = useState(false)
  const [activePost,      setActivePost]      = useState(null)
  const [certPost,        setCertPost]        = useState(null)
  const [copyrightOpen,   setCopyrightOpen]   = useState(false)
  const [profileSheet,    setProfileSheet]    = useState(false)

  function handleSubscribeBtn() {
    if (subscribed) {
      setShowUnsubSheet(true)
    } else {
      setSubscribed(true)
    }
  }

  const tabPosts = tab === 'Публикации' ? POSTS : []

  return (
    <div className="profile" style={{ position: 'relative' }}>
      <div className="profile__scroll">
        <header className="profile__topbar">
          {isOwnProfile ? (
            <span className="logo profile__logo">WriRead</span>
          ) : (
            <button className="profile__back-btn" onClick={() => navigate(-1)}>
              <ChevronLeft size={22} strokeWidth={2} />
              <span>Назад</span>
            </button>
          )}
          <div className="profile__topbar-actions">
            {isOwnProfile ? (
              <>
                <button className="profile__share-btn">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <line x1="8"  y1="18" x2="8"  y2="12"/>
                    <line x1="12" y1="18" x2="12" y2="7"/>
                    <line x1="16" y1="18" x2="16" y2="14"/>
                  </svg>
                </button>
                <button className="profile__share-btn" onClick={() => navigate('/settings')}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                    <line x1="3" y1="9" x2="21" y2="9"/>
                    <line x1="3" y1="15" x2="21" y2="15"/>
                  </svg>
                </button>
              </>
            ) : (
              <button className="profile__share-btn" onClick={() => setProfileSheet(true)}>
                <CircleEllipsis size={28} strokeWidth={1.7} />
              </button>
            )}
          </div>
        </header>

        <div className="profile__card">
          <div className="profile__top">
            <div className="profile__left">
              <h2 className="profile__name">{AUTHOR.name}</h2>
              <span className="profile__username">@{AUTHOR.username}</span>
            </div>
            {AUTHOR.avatar && (
              <img className="profile__avatar" src={AUTHOR.avatar} alt="" />
            )}
          </div>

          <p className="profile__bio">{AUTHOR.bio}</p>

          {AUTHOR.link && (
            <a className="profile__link" href={`https://${AUTHOR.link}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>
              {AUTHOR.link}
            </a>
          )}

<div className="profile__stats">
            <span>Читателей: <b>{AUTHOR.readers}</b></span>
            <span className="profile__stats-dot">·</span>
            <span>Публикаций: <b>{AUTHOR.publications}</b></span>
          </div>

          {isOwnProfile ? (
            <div className="profile__actions">
              <button className="profile__action-btn" onClick={() => navigate('/profile/edit')}>
                Редактировать
              </button>
              <button className="profile__action-btn" onClick={() => navigate('/share-profile')}>
                Поделиться
              </button>
            </div>
          ) : (
            <button
              className={`profile__subscribe ${subscribed ? 'is-subscribed' : ''}`}
              onClick={handleSubscribeBtn}
            >
              {subscribed ? 'Вы подписаны' : 'Подписаться'}
            </button>
          )}
        </div>

        <div className="profile__tabs">
          {(isOwnProfile ? TABS : ['Публикации']).map(t => (
            <button
              key={t}
              className={`profile__tab ${tab === t ? 'is-active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="profile__posts">
          {tab === 'Черновик' ? (
            <div className="profile__empty">
              <PenLine size={32} strokeWidth={1.4} className="profile__empty-icon" />
              <p className="profile__empty-title">Нет черновиков</p>
              <p className="profile__empty-sub">Незавершённые записи будут сохраняться здесь</p>
              <button className="profile__empty-cta" onClick={() => navigate('/create')}>
                Написать запись
              </button>
            </div>
          ) : tab === 'Закладки' ? (
            <div className="profile__empty">
              <Bookmark size={32} strokeWidth={1.4} className="profile__empty-icon" />
              <p className="profile__empty-title">Нет сохранённых</p>
              <p className="profile__empty-sub">Сохранённые публикации появятся здесь</p>
              <button className="profile__empty-cta" onClick={() => navigate('/bookmarks')}>
                Перейти в закладки
              </button>
            </div>
          ) : tabPosts.length === 0 ? (
            <div className="profile__empty">
              <PenLine size={32} strokeWidth={1.4} className="profile__empty-icon" />
              <p className="profile__empty-title">Нет публикаций</p>
              <p className="profile__empty-sub">Здесь появятся опубликованные записи</p>
            </div>
          ) : (
            tabPosts.map(p => (
              <article key={p.id} className="post" onClick={() => navigate(`/post/${p.id}`)} style={{ cursor: 'pointer' }}>
                <div className="post__body">
                  <div className="post__text">
                    <p className="post__time-inline">
                      <span>{p.genre}</span>
                      <span className="post__time-sep">·</span>
                      <span>{timeAgo(p.createdAt)}</span>
                    </p>
                    <h3 className="post__title">{p.title}</h3>
                    {p.thumb && <div className={`post__thumb ${p.thumb}`} />}
                    <p className="post__excerpt">{p.excerpt}</p>
                  </div>
                </div>
                <div className="post__actions">
                  <span className="act"><Heart size={18} strokeWidth={1.6} /><span>{p.likes}</span></span>
                  <span className="act"><MessageSquare size={18} strokeWidth={1.6} /><span>{p.comments}</span></span>
                  <span className="act"><Bookmark size={18} strokeWidth={1.6} /><span>{p.saves}</span></span>
                  <span className="act"><Send size={18} strokeWidth={1.6} /><span>{p.shares}</span></span>
                  {p.protected && (
                    <button
                      className="act post__shield-btn"
                      onClick={e => { e.stopPropagation(); setCertPost(p) }}
                    >
                      <ShieldCheck size={18} strokeWidth={1.6} />
                    </button>
                  )}
                  <button
                    className="post__more-btn"
                    onClick={e => { e.stopPropagation(); setActivePost(p.id) }}
                    style={p.protected ? { marginLeft: 0 } : {}}
                  >
                    <MoreHorizontal size={18} strokeWidth={1.6} />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      <BottomBar />

      {activePost !== null && (() => {
        const post = POSTS.find(p => p.id === activePost)
        return (
          <BottomSheet onClose={() => setActivePost(null)}>
            <BottomSheet.Group>
              <BottomSheet.Item icon={<PenLine size={18} strokeWidth={1.6} />} onClick={() => { navigate('/create'); setActivePost(null) }}>
                Изменить
              </BottomSheet.Item>
            </BottomSheet.Group>
            <BottomSheet.Group>
              <BottomSheet.Item icon={<Link size={18} strokeWidth={1.6} />}>Копировать ссылку</BottomSheet.Item>
              <BottomSheet.Item icon={<Bookmark size={18} strokeWidth={1.6} />}>Сохранить в закладки</BottomSheet.Item>
              <BottomSheet.Item icon={<Pin size={18} strokeWidth={1.6} />}>Прикрепить в профиле</BottomSheet.Item>
            </BottomSheet.Group>
            {post?.protected && (
              <BottomSheet.Group>
                <BottomSheet.Item icon={<ShieldCheck size={18} strokeWidth={1.6} />}>Цифровой сертификат WriRead</BottomSheet.Item>
              </BottomSheet.Group>
            )}
            <BottomSheet.Group>
              <BottomSheet.Item icon={<Trash2 size={18} strokeWidth={1.6} />} danger>Удалить</BottomSheet.Item>
            </BottomSheet.Group>
          </BottomSheet>
        )
      })()}

      {certPost && <CertSheet post={certPost} onClose={() => setCertPost(null)} />}
      {copyrightOpen && <CopyrightSheet onClose={() => setCopyrightOpen(false)} />}

      {profileSheet && (
        <BottomSheet onClose={() => setProfileSheet(false)}>
          <BottomSheet.Group>
            <BottomSheet.Item icon={<QrCode size={18} strokeWidth={1.6} />}>QR-код</BottomSheet.Item>
            <BottomSheet.Item icon={<Link size={18} strokeWidth={1.6} />}>Копировать ссылку</BottomSheet.Item>
            <BottomSheet.Item icon={<Share2 size={18} strokeWidth={1.6} />}>Поделиться</BottomSheet.Item>
          </BottomSheet.Group>
        </BottomSheet>
      )}

      {showUnsubSheet && (
        <BottomSheet onClose={() => setShowUnsubSheet(false)}>
          <BottomSheet.Title>Отписаться?</BottomSheet.Title>
          <BottomSheet.Group>
            <BottomSheet.Item
              icon={<UserMinus size={18} strokeWidth={1.6} />}
              danger
              onClick={() => { setSubscribed(false); setShowUnsubSheet(false) }}
            >
              Отписаться от @{AUTHOR.username}
            </BottomSheet.Item>
          </BottomSheet.Group>
          <BottomSheet.Group>
            <BottomSheet.Item onClick={() => setShowUnsubSheet(false)}>
              Отмена
            </BottomSheet.Item>
          </BottomSheet.Group>
        </BottomSheet>
      )}
    </div>
  )
}
