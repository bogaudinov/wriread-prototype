import { useState } from 'react'
import { Image, Tag, Clock, ArrowRight } from 'lucide-react'
import '../styles/create-variants.css'

function autoResize(e) {
  e.target.style.height = 'auto'
  e.target.style.height = e.target.scrollHeight + 'px'
}

const DEMO_TITLE = 'Между строк'
const DEMO_BODY  = 'Она открыла старый дневник на последней странице — там стояла единственная фраза, которую она так и не решилась дописать.'
const DEMO_GENRE = 'Рассказы'

// ─── Variant A: Editorial ─────────────────────────────────────────────────────

function VariantA() {
  const [title, setTitle] = useState(DEMO_TITLE)
  const [body,  setBody]  = useState(DEMO_BODY)
  const [genre]           = useState(DEMO_GENRE)
  const has = title.trim() || body.trim()

  return (
    <div className="va">
      <header className="va__header">
        <button className="va__cancel">Отмена</button>
        <span className={`va__save${has ? ' is-on' : ''}`}>{has ? '● Сохранено' : ''}</span>
        <button className={`va__publish${has ? ' is-active' : ''}`}>Опубликовать</button>
      </header>

      <div className="va__scroll">
        <button className="va__cover-btn">
          <Image size={14} strokeWidth={1.5} />
          <span>Добавить обложку</span>
        </button>

        <div className="va__content">
          {genre && <span className="va__rubric">{genre.toUpperCase()}</span>}
          <textarea
            className="va__title"
            value={title}
            rows={1}
            onChange={e => setTitle(e.target.value)}
            onInput={autoResize}
            placeholder="Заголовок вашей записи"
          />
          <textarea
            className="va__body"
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Начните писать…"
          />
        </div>
      </div>

      <div className="va__toolbar">
        <button className="va__tool">
          <Image size={17} strokeWidth={1.5} />
          <span>Обложка</span>
        </button>
        <button className={`va__tool${genre ? ' is-active' : ''}`}>
          <Tag size={17} strokeWidth={1.5} />
          <span>Жанр</span>
        </button>
        <button className="va__tool">
          <Clock size={17} strokeWidth={1.5} />
          <span>Черновики</span>
        </button>
      </div>
    </div>
  )
}

// ─── Variant B: Focus ─────────────────────────────────────────────────────────

function VariantB() {
  const [title, setTitle] = useState(DEMO_TITLE)
  const [body,  setBody]  = useState(DEMO_BODY)
  const [genre]           = useState(DEMO_GENRE)
  const has = title.trim() || body.trim()

  return (
    <div className="vb">
      <header className="vb__header">
        <button className="vb__cancel">Отмена</button>
        <span className="vb__save">{has ? 'Сохранено' : ''}</span>
        <button className={`vb__publish${has ? ' is-active' : ''}`}>Опубликовать</button>
      </header>

      <div className="vb__scroll">
        <div className="vb__content">
          <textarea
            className="vb__title"
            value={title}
            rows={1}
            onChange={e => setTitle(e.target.value)}
            onInput={autoResize}
            placeholder="Заголовок"
          />
          <hr className="vb__rule" />
          {genre && <span className="vb__genre-label">{genre}</span>}
          <textarea
            className="vb__body"
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Начните писать…"
          />
        </div>
      </div>

      <div className="vb__toolbar">
        <button className="vb__tool">
          <Image size={19} strokeWidth={1.4} />
        </button>
        <button className={`vb__tool${genre ? ' is-active' : ''}`}>
          <Tag size={19} strokeWidth={1.4} />
        </button>
        <button className="vb__tool">
          <Clock size={19} strokeWidth={1.4} />
        </button>
      </div>
    </div>
  )
}

// ─── Variant C: Studio ────────────────────────────────────────────────────────

function VariantC() {
  const [title, setTitle] = useState(DEMO_TITLE)
  const [body,  setBody]  = useState(DEMO_BODY)
  const [genre]           = useState(DEMO_GENRE)
  const has = title.trim() || body.trim()

  return (
    <div className="vc">
      <header className="vc__header">
        <button className="vc__cancel">Отмена</button>
        <button className={`vc__publish${has ? ' is-active' : ''}`} disabled={!has}>
          Опубликовать <ArrowRight size={13} strokeWidth={2.5} />
        </button>
      </header>

      <div className="vc__scroll">
        <button className="vc__cover-zone">
          <div className="vc__cover-icon">
            <Image size={18} strokeWidth={1.5} color="#AAA" />
          </div>
          <span className="vc__cover-label">Добавить обложку</span>
        </button>

        <div className="vc__content">
          {genre && <button className="vc__genre-chip">{genre}</button>}
          <textarea
            className="vc__title"
            value={title}
            rows={1}
            onChange={e => setTitle(e.target.value)}
            onInput={autoResize}
            placeholder="Заголовок вашей записи"
          />
          <textarea
            className="vc__body"
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Начните писать…"
          />
        </div>
      </div>

      <div className="vc__toolbar-wrap">
        <div className="vc__toolbar">
          <div className="vc__toolbar-left">
            <button className="vc__tool">
              <Image size={17} strokeWidth={1.5} />
              <span>Обложка</span>
            </button>
            <button className={`vc__tool${genre ? ' is-active' : ''}`}>
              <Tag size={17} strokeWidth={1.5} />
              <span>Жанр</span>
            </button>
            <button className="vc__tool">
              <Clock size={17} strokeWidth={1.5} />
              <span>Черновики</span>
            </button>
          </div>
          <span className="vc__save">{has ? 'Сохранено' : ''}</span>
        </div>
      </div>
    </div>
  )
}

// ─── Switcher ─────────────────────────────────────────────────────────────────

const TABS = [
  { id: 'a', label: 'А · Редакция' },
  { id: 'b', label: 'Б · Фокус'    },
  { id: 'c', label: 'В · Студия'   },
]

export default function CreateVariants() {
  const [active, setActive] = useState('a')
  return (
    <div className="cvr">
      <div className="cvr__tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`cvr__tab${active === t.id ? ' is-active' : ''}`}
            onClick={() => setActive(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="cvr__body">
        {active === 'a' && <VariantA />}
        {active === 'b' && <VariantB />}
        {active === 'c' && <VariantC />}
      </div>
    </div>
  )
}
