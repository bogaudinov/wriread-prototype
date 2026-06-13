import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Image, Tag, X, Clock, Sparkles, Images, ArrowRight } from 'lucide-react'
import BottomSheet from '../components/BottomSheet.jsx'
import { timeAgo } from '../utils/date.js'
import '../styles/create-post.css'

const GENRES = [
  'Стихи', 'Сказки', 'Драма', 'Романы', 'Рассказы',
  'Поэмы', 'Детектив', 'Фэнтези', 'Басня', 'Аниме',
  'Манга', 'Сценарии', 'Песни', 'Игры', 'Другое',
]

const DRAFTS = [
  {
    id: 1,
    title: 'Между строк',
    genre: 'Рассказы',
    body: 'Она открыла старый дневник на последней странице — там стояла единственная фраза, которую она так и не решилась дописать.',
    updatedAt: '2026-06-07T06:00:00',
  },
  {
    id: 2,
    title: 'Письма, которые я так и не решился отправить',
    genre: 'Поэмы',
    body: 'Твои письма пахнут летом и горьким чаем. Я читаю их по ночам, когда дом замолкает.',
    updatedAt: '2026-06-02T10:00:00',
  },
  {
    id: 3,
    title: 'Когда тишина становится громче любых слов вокруг',
    genre: 'Детектив',
    body: 'Он стоял у окна и смотрел на город, который давно перестал его узнавать.',
    updatedAt: '2026-05-09T10:00:00',
  },
  {
    id: 4,
    title: '',
    genre: '',
    body: 'Сегодня утром я понял, что всё это время писал не для других — а чтобы самому не забыть, каким я был.',
    updatedAt: '2026-04-01T10:00:00',
  },
]

const DEMO_COVER    = 'https://picsum.photos/seed/wriread/800/400'
const AI_COVER_BASE = 'https://picsum.photos/seed/ai'

export default function CreatePost() {
  const navigate = useNavigate()
  const titleRef = useRef(null)
  const aiTimerRef = useRef(null)

  const [title,           setTitle]           = useState('')
  const [body,            setBody]            = useState('')
  const [genres,          setGenres]          = useState([])
  const [cover,           setCover]           = useState(null)
  const [coverLoading,    setCoverLoading]    = useState(false)
  const [showGenres,      setShowGenres]      = useState(false)
  const [showCoverSheet,  setShowCoverSheet]  = useState(false)
  const [showDrafts,      setShowDrafts]      = useState(false)
  const [showCancelAlert, setShowCancelAlert] = useState(false)
  const [showAiPopup,     setShowAiPopup]     = useState(false)
  const [pendingDraft,    setPendingDraft]    = useState(null)
  const [saveStatus,      setSaveStatus]      = useState('')
  const [popoverVisible,  setPopoverVisible]  = useState(false)
  const popoverTimerRef = useRef(null)

  // Любой контент — для показа диалога отмены и AI-обложки
  const hasContent = title.trim().length > 0 || body.trim().length > 0
  // Оба поля заполнены — для активации кнопки «Опубликовать»
  const canPublish = title.trim().length > 0 && body.trim().length > 0

  useEffect(() => { titleRef.current?.focus() }, [])

  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
  }, [title])

  useEffect(() => {
    if (!title.trim() && !body.trim()) { setSaveStatus(''); return }
    setSaveStatus('saving')
    const t = setTimeout(() => setSaveStatus('saved'), 1200)
    return () => clearTimeout(t)
  }, [title, body])

  useEffect(() => {
    clearTimeout(popoverTimerRef.current)
    if (saveStatus === 'saving' || saveStatus === 'loaded') {
      setPopoverVisible(true)
    } else if (saveStatus === 'saved') {
      setPopoverVisible(true)
      popoverTimerRef.current = setTimeout(() => setPopoverVisible(false), 2000)
    } else {
      setPopoverVisible(false)
    }
    return () => clearTimeout(popoverTimerRef.current)
  }, [saveStatus])

  useEffect(() => () => clearTimeout(aiTimerRef.current), [])

  function handleCancel() {
    hasContent ? setShowCancelAlert(true) : navigate(-1)
  }

  function handlePublish() {
    navigate('/published', {
      state: { title: title.trim() || 'Без названия', genre: genres[0] || 'Рассказ', body, postId: 1 },
    })
  }

  // Сохранить черновик → если ждёт черновик для загрузки, загружаем его; иначе уходим в профиль
  function handleSaveDraft() {
    if (pendingDraft) {
      applyDraft(pendingDraft)
    } else {
      navigate('/profile')
    }
  }

  // Удалить / заменить без сохранения
  function handleDiscard() {
    if (pendingDraft) {
      applyDraft(pendingDraft)
    } else {
      navigate(-1)
    }
  }

  // Закрыть диалог без действия
  function handleContinue() {
    setShowCancelAlert(false)
    setPendingDraft(null)
  }

  // Применить черновик (общая логика)
  function applyDraft(draft) {
    setTitle(draft.title)
    setBody(draft.body)
    setGenres(draft.genre ? [draft.genre] : [])
    setCover(null)
    setPendingDraft(null)
    setShowCancelAlert(false)
    setSaveStatus('loaded')
    setTimeout(() => setSaveStatus('saved'), 1800)
  }

  function toggleGenre(g) {
    setGenres([g])
    setShowGenres(false)
  }

  function handlePickCover() {
    setCover(DEMO_COVER)
    setShowCoverSheet(false)
  }

  function handleGenerateCover() {
    // Нет текста → закрываем шит и показываем popup
    if (!hasContent) {
      setShowCoverSheet(false)
      setShowAiPopup(true)
      return
    }
    setShowCoverSheet(false)
    setCoverLoading(true)
    setCover(null)
    aiTimerRef.current = setTimeout(() => {
      const seed = (title || body).slice(0, 8).replace(/\s/g, '')
      setCover(`${AI_COVER_BASE}-${seed}/800/400`)
      setCoverLoading(false)
    }, 2000)
  }

  function loadDraft(draft) {
    // Если форма заполнена — показываем тот же диалог, что при отмене
    if (hasContent) {
      setShowDrafts(false)
      setPendingDraft(draft)
      setShowCancelAlert(true)
      return
    }
    applyDraft(draft)
    setShowDrafts(false)
  }

  return (
    <div className="create">

      <header className="create__header">
        <button className="create__cancel" onClick={handleCancel}>Отмена</button>
        <button
          className={`create__publish-btn${canPublish ? ' is-active' : ''}`}
          disabled={!canPublish}
          onClick={handlePublish}
        >
          Опубликовать <ArrowRight size={13} strokeWidth={2.5} />
        </button>
      </header>

      <div className={`create__save-popover${popoverVisible ? ' is-visible' : ''}`}>
        {saveStatus === 'saving' && 'Сохраняется…'}
        {saveStatus === 'saved'  && 'Сохранено'}
        {saveStatus === 'loaded' && 'Черновик открыт'}
      </div>

      <div className="create__scroll">

        {coverLoading ? (
          <div className="create__cover-shimmer">
            <span className="create__cover-shimmer-label">
              <Sparkles size={13} strokeWidth={1.8} />
              Генерирую обложку…
            </span>
          </div>
        ) : cover ? (
          <div className="create__cover">
            <img src={cover} alt="" className="create__cover-img" />
            <button className="create__cover-remove" onClick={() => setCover(null)}>
              <X size={15} strokeWidth={2.5} />
            </button>
          </div>
        ) : (
          <button className="create__cover-add" onClick={() => setShowCoverSheet(true)}>
            <Image size={15} strokeWidth={1.6} />
            <span>Добавить обложку</span>
          </button>
        )}

        <div className="create__content">
          <button
            className={`create__rubric${genres.length === 0 ? ' create__rubric--empty' : ''}`}
            onClick={() => setShowGenres(true)}
          >
            {genres.length > 0 ? genres[0].toUpperCase() : 'ЖАНР'}
          </button>

          <textarea
            ref={titleRef}
            className="create__title"
            rows={1}
            placeholder="Заголовок вашей записи"
            value={title}
            onChange={e => setTitle(e.target.value)}
            onInput={e => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px' }}
          />

          <textarea
            className="create__body"
            placeholder="Начните писать..."
            value={body}
            onChange={e => setBody(e.target.value)}
          />
        </div>
      </div>

      <div className="create__toolbar">
        <button
          className={`create__tool-btn${cover || coverLoading ? ' is-active' : ''}`}
          onClick={() => setShowCoverSheet(true)}
        >
          <Image size={20} strokeWidth={1.6} />
        </button>
        <span className="create__tool-divider" />
        <button
          className={`create__tool-btn${genres.length > 0 ? ' is-active' : ''}`}
          onClick={() => setShowGenres(true)}
        >
          <Tag size={20} strokeWidth={1.6} />
        </button>
        <span className="create__tool-divider" />
        <button className="create__tool-btn" onClick={() => setShowDrafts(true)}>
          <Clock size={20} strokeWidth={1.6} />
        </button>
      </div>

      {/* Genre sheet */}
      {showGenres && (
        <BottomSheet onClose={() => setShowGenres(false)}>
          <BottomSheet.Title>Жанр</BottomSheet.Title>
          <div className="genre-scroll">
            <BottomSheet.Group>
              {GENRES.map(g => (
                <BottomSheet.Item
                  key={g}
                  radio
                  selected={genres.includes(g)}
                  icon={<Check size={16} strokeWidth={2.5} />}
                  onClick={() => toggleGenre(g)}
                >
                  {g}
                </BottomSheet.Item>
              ))}
            </BottomSheet.Group>
          </div>
          <BottomSheet.Group>
            <BottomSheet.Item onClick={() => setShowGenres(false)}>Готово</BottomSheet.Item>
          </BottomSheet.Group>
        </BottomSheet>
      )}

      {/* Cover sheet — обе опции в одной группе */}
      {showCoverSheet && (
        <BottomSheet onClose={() => setShowCoverSheet(false)}>
          <BottomSheet.Title>Обложка</BottomSheet.Title>
          <BottomSheet.Group>
            <BottomSheet.Item
              icon={<Images size={18} strokeWidth={1.6} />}
              onClick={handlePickCover}
            >
              Загрузить из галереи
            </BottomSheet.Item>
            <BottomSheet.Item
              icon={<Sparkles size={18} strokeWidth={1.6} />}
              onClick={handleGenerateCover}
            >
              Сгенерировать с AI
            </BottomSheet.Item>
          </BottomSheet.Group>
          <BottomSheet.Group>
            <BottomSheet.Item onClick={() => setShowCoverSheet(false)}>Отмена</BottomSheet.Item>
          </BottomSheet.Group>
        </BottomSheet>
      )}

      {/* Drafts sheet */}
      {showDrafts && (
        <BottomSheet onClose={() => setShowDrafts(false)}>
          <BottomSheet.Title>Черновики</BottomSheet.Title>
          <div className="drafts-scroll">
            <BottomSheet.Group>
              {DRAFTS.map(draft => (
                <button key={draft.id} className="create__draft-row" onClick={() => loadDraft(draft)}>
                  <div className="create__draft-head">
                    <span className="create__draft-name">
                      {draft.title || 'Без названия'}
                    </span>
                    <span className="create__draft-meta">
                      {draft.genre && <span className="create__draft-genre">{draft.genre}</span>}
                      <span className="create__draft-date">{timeAgo(draft.updatedAt)}</span>
                    </span>
                  </div>
                  <p className="create__draft-preview">{draft.body}</p>
                </button>
              ))}
            </BottomSheet.Group>
          </div>
          <BottomSheet.Group>
            <BottomSheet.Item onClick={() => setShowDrafts(false)}>Закрыть</BottomSheet.Item>
          </BottomSheet.Group>
        </BottomSheet>
      )}

      {/* Cancel / draft-replace alert — стандартный BottomSheet */}
      {showCancelAlert && (
        <BottomSheet onClose={handleContinue} zIndex={300}>
          <BottomSheet.Title>Сохранить черновик?</BottomSheet.Title>
          <BottomSheet.Description>
            Запись не будет опубликована, но останется в черновиках.
          </BottomSheet.Description>
          <BottomSheet.Group>
            <BottomSheet.Item onClick={handleSaveDraft}>
              Сохранить черновик
            </BottomSheet.Item>
            <BottomSheet.Item onClick={handleContinue}>Продолжить редактирование</BottomSheet.Item>
          </BottomSheet.Group>
          <BottomSheet.Group>
            <BottomSheet.Item danger onClick={handleDiscard}>
              {pendingDraft ? 'Заменить без сохранения' : 'Удалить'}
            </BottomSheet.Item>
          </BottomSheet.Group>
        </BottomSheet>
      )}

      {/* AI popup — нет текста */}
      {showAiPopup && (
        <div className="ai-popup-overlay" onClick={() => setShowAiPopup(false)}>
          <div className="ai-popup" onClick={e => e.stopPropagation()}>
            <h4 className="ai-popup__title">Нет текста</h4>
            <p className="ai-popup__text">
              Чтобы сгенерировать обложку с&nbsp;AI, сначала напишите хотя бы несколько слов.
            </p>
            <button className="ai-popup__ok" onClick={() => setShowAiPopup(false)}>Ок</button>
          </div>
        </div>
      )}

    </div>
  )
}
