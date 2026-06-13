import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import '../styles/profile-variants2.css'

const AUTHOR = {
  name: 'Елена Морозова',
  username: 'elle_writer',
  bio: 'Пишу, чтобы понять. Читаю, чтобы жить.',
  about: 'Пишу рассказы и заметки о жизни. Люблю тишину, книги и кафе.',
  link: 'elle-writer.com',
  publications: 32,
  readers: '1.2K',
  following: 138,
  genres: ['Рассказ', 'Стихи', 'Миниатюра', 'Эссе', 'Заметки'],
}

const AVATAR = 'https://i.pravatar.cc/150?img=47'

export default function ProfileVariants2() {
  const navigate = useNavigate()
  return (
    <div className="pv2">
      <header className="pv2__header">
        <button className="pv2__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="pv2__title">Стили профиля · 6–10</span>
        <div style={{ width: 40 }} />
      </header>

      <div className="pv2__scroll">

        <Label n="6" title="Hero Name" sub="Имя как заголовок, serif крупный" />
        <Style6 />

        <Label n="7" title="No Avatar" sub="Чистая типографика, без фото" />
        <Style7 />

        <Label n="8" title="Banner" sub="Тёмная шапка, светлое тело" />
        <Style8 />

        <Label n="9" title="Newspaper" sub="Газетная, центрированная" />
        <Style9 />

        <Label n="10" title="Grid Stats" sub="Статистика как главный акцент" />
        <Style10 />

        <div style={{ height: 40 }} />
      </div>
    </div>
  )
}

function Label({ n, title, sub }) {
  return (
    <div className="pv2__label">
      <span className="pv2__label-n">{n}</span>
      <div>
        <span className="pv2__label-title">{title}</span>
        <span className="pv2__label-sub">{sub}</span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   6. HERO NAME
   Имя огромное serif, аватар крошечный
   рядом с @username над именем.
   Нет статистики. Bio + теги.
   ══════════════════════════════════════════ */
function Style6() {
  return (
    <div className="pv2__card pv2__card--6">
      <div className="s6__byline">
        <img className="s6__avatar" src={AVATAR} alt="" />
        <span className="s6__username">@{AUTHOR.username}</span>
      </div>
      <h1 className="s6__name">{AUTHOR.name}</h1>
      <p className="s6__bio">{AUTHOR.bio}</p>
      <div className="s6__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s6__tag">{g}</span>)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   7. AVATAR RIGHT
   Имя слева 28px sans 800 (как закладки),
   аватар справа. Статистика строкой.
   Bio курсивом. Теги.
   ══════════════════════════════════════════ */
function Style7() {
  return (
    <div className="pv2__card pv2__card--7">
      <div className="s7__top">
        <div className="s7__left">
          <h2 className="s7__name">{AUTHOR.name}</h2>
          <span className="s7__username">@{AUTHOR.username}</span>
        </div>
        <img className="s7__avatar" src={AVATAR} alt="" />
      </div>
      <div className="s7__stats">
        <span><b>{AUTHOR.publications}</b> публ.</span>
        <span className="s7__dot">·</span>
        <span><b>{AUTHOR.readers}</b> чит.</span>
        <span className="s7__dot">·</span>
        <span><b>{AUTHOR.following}</b> подп.</span>
      </div>
      <div className="s7__divider" />
      <p className="s7__bio">{AUTHOR.bio}</p>
      <div className="s7__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s7__tag">{g}</span>)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   8. BANNER
   Тёмная шапка: аватар + имя + username.
   Светлое тело: bio + теги.
   Нет статистики.
   ══════════════════════════════════════════ */
function Style8() {
  return (
    <div className="pv2__card pv2__card--8">
      <div className="s8__banner">
        <img className="s8__avatar" src={AVATAR} alt="" />
        <div className="s8__info">
          <h2 className="s8__name">{AUTHOR.name}</h2>
          <span className="s8__username">@{AUTHOR.username}</span>
        </div>
      </div>
      <div className="s8__body">
        <p className="s8__bio">{AUTHOR.bio}</p>
        <div className="s8__tags">
          {AUTHOR.genres.map(g => <span key={g} className="s8__tag">{g}</span>)}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   9. NEWSPAPER
   Имя крупный serif по центру.
   Горизонтальные линии выше и ниже.
   @username + статистика центрированы.
   Bio курсивом по центру. Теги.
   ══════════════════════════════════════════ */
function Style9() {
  return (
    <div className="pv2__card pv2__card--9">
      <img className="s9__avatar" src={AVATAR} alt="" />
      <div className="s9__rule" />
      <h1 className="s9__name">{AUTHOR.name}</h1>
      <div className="s9__rule" />
      <span className="s9__username">@{AUTHOR.username}</span>
      <div className="s9__stats">
        <span><b>{AUTHOR.publications}</b> публ.</span>
        <span className="s9__dot">·</span>
        <span><b>{AUTHOR.readers}</b> чит.</span>
        <span className="s9__dot">·</span>
        <span><b>{AUTHOR.following}</b> подп.</span>
      </div>
      <p className="s9__bio">{AUTHOR.bio}</p>
      <div className="s9__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s9__tag">{g}</span>)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   10. GRID STATS
   Аватар + имя строкой сверху.
   Три стата — крупные, как витрина.
   Тонкая линия. Bio + теги.
   ══════════════════════════════════════════ */
function Style10() {
  return (
    <div className="pv2__card pv2__card--10">
      <div className="s10__top">
        <img className="s10__avatar" src={AVATAR} alt="" />
        <div className="s10__info">
          <span className="s10__name">{AUTHOR.name}</span>
          <span className="s10__username">@{AUTHOR.username}</span>
        </div>
      </div>
      <div className="s10__stats">
        <div className="s10__stat">
          <span className="s10__n">{AUTHOR.publications}</span>
          <span className="s10__l">Публикаций</span>
        </div>
        <div className="s10__sep" />
        <div className="s10__stat">
          <span className="s10__n">{AUTHOR.readers}</span>
          <span className="s10__l">Читателей</span>
        </div>
        <div className="s10__sep" />
        <div className="s10__stat">
          <span className="s10__n">{AUTHOR.following}</span>
          <span className="s10__l">Подписок</span>
        </div>
      </div>
      <div className="s10__divider" />
      <p className="s10__bio">{AUTHOR.bio}</p>
      <div className="s10__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s10__tag">{g}</span>)}
      </div>
    </div>
  )
}
