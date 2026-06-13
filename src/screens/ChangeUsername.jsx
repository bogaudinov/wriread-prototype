import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import '../styles/settings-screens.css'

const CURRENT = 'elle_writer'

export default function ChangeUsername() {
  const navigate = useNavigate()
  const [value, setValue] = useState(CURRENT)

  const isValid = /^[a-z0-9_]{5,20}$/.test(value)
  const changed = value !== CURRENT
  const canSave = isValid && changed

  return (
    <div className="sset">
      <header className="sset__header">
        <button className="sset__cancel" onClick={() => navigate(-1)}>
          Отмена
        </button>
        <span className="sset__title">Имя пользователя</span>
        <button className="sset__done" onClick={() => navigate(-1)} disabled={!canSave}>
          Готово
        </button>
      </header>

      <div className="sset__scroll">
        <div className="sset__field">
          <div className="sset__input-wrap">
            <input
              className="sset__input sset__input--with-btn"
              value={value}
              onChange={e => setValue(e.target.value.toLowerCase())}
              placeholder="your_username"
              maxLength={20}
              autoFocus
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
            {value.length > 0 && (
              <button className="sset__input-btn" onClick={() => setValue('')}>
                <X size={16} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        <div className="sset__username-hints">
          <p className="sset__username-hint-block">
            Вы можете выбрать публичное имя пользователя в WriRead. В этом случае другие люди смогут найти вас по этому имени.
          </p>
          <p className="sset__username-hint-block">
            Можно использовать a–z, 0–9 и&nbsp;_. Минимальная длина — 5 символов.
          </p>
          {value.length >= 5 && isValid && (
            <p className="sset__username-hint-block">
              По этой ссылке откроется ваш профиль:{' '}
              <span className="sset__username-link">wriread.com/{value}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
