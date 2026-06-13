import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import '../styles/selector-variants.css'

export default function SelectorVariants() {
  const navigate = useNavigate()

  const [role1, setRole1] = useState('Автор')
  const [gender1, setGender1] = useState('Не указано')

  const [role2, setRole2] = useState('Автор')
  const [gender2, setGender2] = useState('Не указано')

  const [role3, setRole3] = useState('Автор')
  const [gender3, setGender3] = useState('Не указано')

  return (
    <div className="sv">
      <header className="sv__header">
        <button className="sv__back" onClick={() => navigate(-1)}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="sv__title">Выбор стиля</span>
        <div style={{ width: 40 }} />
      </header>

      <div className="sv__scroll">

        {/* ── Вариант 1: Строки с галочкой ── */}
        <div className="sv__label">Вариант 1 — Строки с галочкой</div>
        <div className="sv__card">
          <span className="sv__field-label">Роль</span>
          <div className="sv__check-group">
            {['Автор', 'Читатель'].map((r) => (
              <button
                key={r}
                className={`sv__check-row ${role1 === r ? 'is-active' : ''}`}
                onClick={() => setRole1(r)}
              >
                <span>{r}</span>
                {role1 === r && <CheckIcon />}
              </button>
            ))}
          </div>

          <span className="sv__field-label sv__field-label--mt">Пол</span>
          <div className="sv__check-group">
            {['Не указано', 'Мужской', 'Женский'].map((g) => (
              <button
                key={g}
                className={`sv__check-row ${gender1 === g ? 'is-active' : ''}`}
                onClick={() => setGender1(g)}
              >
                <span>{g}</span>
                {gender1 === g && <CheckIcon />}
              </button>
            ))}
          </div>
        </div>

        {/* ── Вариант 2: Outlined pills ── */}
        <div className="sv__label">Вариант 2 — Outlined pills</div>
        <div className="sv__card">
          <span className="sv__field-label">Роль</span>
          <div className="sv__pills">
            {['Автор', 'Читатель'].map((r) => (
              <button
                key={r}
                className={`sv__pill ${role2 === r ? 'is-active' : ''}`}
                onClick={() => setRole2(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <span className="sv__field-label sv__field-label--mt">Пол</span>
          <div className="sv__pills">
            {['Не указано', 'Мужской', 'Женский'].map((g) => (
              <button
                key={g}
                className={`sv__pill ${gender2 === g ? 'is-active' : ''}`}
                onClick={() => setGender2(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* ── Вариант 3: Sliding segmented ── */}
        <div className="sv__label">Вариант 3 — Segmented control</div>
        <div className="sv__card">
          <span className="sv__field-label">Роль</span>
          <div className="sv__seg-wrap">
            <div
              className="sv__seg-indicator"
              style={{
                width: `calc(50% - 3px)`,
                transform: `translateX(${role3 === 'Автор' ? '3px' : 'calc(100% + 0px)'})`,
              }}
            />
            {['Автор', 'Читатель'].map((r) => (
              <button
                key={r}
                className={`sv__seg-btn ${role3 === r ? 'is-active' : ''}`}
                onClick={() => setRole3(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <span className="sv__field-label sv__field-label--mt">Пол</span>
          <div className="sv__seg-wrap sv__seg-wrap--3">
            <div
              className="sv__seg-indicator"
              style={{
                width: `calc(33.33% - 3px)`,
                transform: `translateX(${
                  gender3 === 'Не указано' ? '3px' :
                  gender3 === 'Мужской' ? 'calc(100% + 3px)' :
                  'calc(200% + 3px)'
                })`,
              }}
            />
            {['Не указано', 'Мужской', 'Женский'].map((g) => (
              <button
                key={g}
                className={`sv__seg-btn ${gender3 === g ? 'is-active' : ''}`}
                onClick={() => setGender3(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
      <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
