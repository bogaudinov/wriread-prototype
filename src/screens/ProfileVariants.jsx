import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ExternalLink } from 'lucide-react'
import '../styles/profile-variants.css'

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

export default function ProfileVariants() {
  const navigate = useNavigate()
  return (
    <div className="pv">
      <header className="pv__header">
        <button className="pv__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="pv__title">Стили профиля</span>
        <div style={{ width: 40 }} />
      </header>

      <div className="pv__scroll">

        <Label n="1" title="Editorial" sub="Литературный, строгий" />
        <Style1 />

        <Label n="2" title="Portrait" sub="Открытый, центрированный" />
        <Style2 />

        <Label n="3" title="Compact" sub="Лаконичный, по делу" />
        <Style3 />

        <Label n="4" title="Cover" sub="Журнальная обложка" />
        <Style4 />

        <Label n="5" title="Asymmetric" sub="Смещённый, свежий" />
        <Style5 />

        <div style={{ height: 40 }} />
      </div>
    </div>
  )
}

function Label({ n, title, sub }) {
  return (
    <div className="pv__label">
      <span className="pv__label-n">{n}</span>
      <div>
        <span className="pv__label-title">{title}</span>
        <span className="pv__label-sub">{sub}</span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   1. EDITORIAL
   Имя — крупный serif, аватар маленький
   Нет статистики. Только bio + теги.
   ══════════════════════════════════════════ */
function Style1() {
  return (
    <div className="pv__card pv__card--1">
      <div className="s1__top">
        <img className="s1__avatar" src={AVATAR} alt="" />
        <span className="s1__username">@{AUTHOR.username}</span>
      </div>
      <h1 className="s1__name">{AUTHOR.name}</h1>
      <p className="s1__bio">{AUTHOR.bio}</p>
      <div className="s1__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s1__tag">{g}</span>)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   2. PORTRAIT
   Аватар по центру, крупный.
   Статистика, bio и теги — всё центрировано.
   ══════════════════════════════════════════ */
function Style2() {
  return (
    <div className="pv__card pv__card--2">
      <img className="s2__avatar" src={AVATAR} alt="" />
      <h2 className="s2__name">{AUTHOR.name}</h2>
      <p className="s2__username">@{AUTHOR.username}</p>
      <div className="s2__stats">
        <div className="s2__stat"><span className="s2__stat-n">{AUTHOR.publications}</span><span className="s2__stat-l">Публикаций</span></div>
        <div className="s2__stat"><span className="s2__stat-n">{AUTHOR.readers}</span><span className="s2__stat-l">Читателей</span></div>
        <div className="s2__stat"><span className="s2__stat-n">{AUTHOR.following}</span><span className="s2__stat-l">Подписки</span></div>
      </div>
      <p className="s2__bio">{AUTHOR.bio}</p>
      <div className="s2__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s2__tag">{g}</span>)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   3. COMPACT
   Аватар слева, имя 28px справа.
   Bio отдельной строкой под.
   Статистика строкой внизу.
   ══════════════════════════════════════════ */
function Style3() {
  return (
    <div className="pv__card pv__card--3">
      <div className="s3__row">
        <img className="s3__avatar" src={AVATAR} alt="" />
        <div className="s3__info">
          <span className="s3__name">{AUTHOR.name.split(' ')[0]}</span>
          <span className="s3__username">@{AUTHOR.username}</span>
        </div>
      </div>
      <p className="s3__bio">{AUTHOR.bio}</p>
      <div className="s3__stats">
        <span className="s3__stat"><b>{AUTHOR.publications}</b> публикаций</span>
        <span className="s3__dot">·</span>
        <span className="s3__stat"><b>{AUTHOR.readers}</b> читателей</span>
        <span className="s3__dot">·</span>
        <span className="s3__stat"><b>{AUTHOR.following}</b> подписок</span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   4. COVER
   Аватар — фото на всю ширину с градиентом.
   Имя поверх фото снизу.
   Только теги под карточкой.
   ══════════════════════════════════════════ */
function Style4() {
  return (
    <div className="pv__card pv__card--4">
      <div className="s4__cover">
        <div className="s4__gradient" />
        <div className="s4__meta">
          <img className="s4__avatar" src={AVATAR} alt="" />
          <div>
            <h2 className="s4__name">{AUTHOR.name}</h2>
            <span className="s4__username">@{AUTHOR.username}</span>
          </div>
        </div>
      </div>
      <div className="s4__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s4__tag">{g}</span>)}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════
   5. ASYMMETRIC
   Аватар большой справа.
   Имя + stats — слева.
   Bio под, теги.
   ══════════════════════════════════════════ */
function Style5() {
  return (
    <div className="pv__card pv__card--5">
      <div className="s5__top">
        <div className="s5__left">
          <h2 className="s5__name">{AUTHOR.name}</h2>
          <span className="s5__username">@{AUTHOR.username}</span>
          <div className="s5__stats">
            <div className="s5__stat"><span className="s5__n">{AUTHOR.publications}</span><span className="s5__l">Публ.</span></div>
            <div className="s5__stat"><span className="s5__n">{AUTHOR.readers}</span><span className="s5__l">Читат.</span></div>
            <div className="s5__stat"><span className="s5__n">{AUTHOR.following}</span><span className="s5__l">Подп.</span></div>
          </div>
        </div>
        <img className="s5__avatar" src={AVATAR} alt="" />
      </div>
      <p className="s5__bio">{AUTHOR.bio}</p>
      <div className="s5__tags">
        {AUTHOR.genres.map(g => <span key={g} className="s5__tag">{g}</span>)}
      </div>
    </div>
  )
}
