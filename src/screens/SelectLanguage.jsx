import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Check } from 'lucide-react'
import '../styles/settings-screens.css'

const LANGUAGES = [
  { code: 'ru', name: 'Русский',     native: 'Русский'  },
  { code: 'en', name: 'Английский',  native: 'English'  },
  { code: 'tr', name: 'Турецкий',    native: 'Türkçe'   },
  { code: 'es', name: 'Испанский',   native: 'Español'  },
  { code: 'fr', name: 'Французский', native: 'Français' },
  { code: 'zh', name: 'Китайский',   native: '中文'      },
  { code: 'ar', name: 'Арабский',    native: 'العربية'  },
  { code: 'fa', name: 'Персидский',  native: 'فارسی'    },
  { code: 'de', name: 'Немецкий',    native: 'Deutsch'  },
]

export default function SelectLanguage() {
  const navigate   = useNavigate()
  const [selected, setSelected] = useState(() => localStorage.getItem('language') || 'ru')
  const saved      = localStorage.getItem('language') || 'ru'
  const changed    = selected !== saved

  function handleDone() {
    localStorage.setItem('language', selected)
    navigate(-1)
  }

  return (
    <div className="sset">
      <header className="sset__header">
        <button className="sset__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="sset__title">Язык</span>
        <button className="sset__done" onClick={handleDone} disabled={!changed}>
          Готово
        </button>
      </header>

      <div className="sset__scroll">
        <div className="sset__options">
          {LANGUAGES.map(lang => {
            const active = selected === lang.code
            return (
              <button
                key={lang.code}
                className="sset__option"
                onClick={() => setSelected(lang.code)}
              >
                <div className="sset__option-text">
                  <div>{lang.native}</div>
                  {lang.name !== lang.native && (
                    <div className="sset__option-sub">{lang.name}</div>
                  )}
                </div>
                <div className={`sset__option-check ${active ? 'is-active' : ''}`}>
                  {active && <Check size={12} strokeWidth={3} />}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
