import { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { ShieldCheck, AlertCircle } from 'lucide-react'
import '../styles/certificate-processing.css'

const STEPS = [
  'Создаём уникальный отпечаток',
  'Фиксируем момент создания',
  'Регистрируем в системе',
  'Готовим ваш сертификат',
]

const CERT = {
  number: 'WR-YFJA-19128-YC8E',
  date: '4 июня 2026, 14:32:18 (UTC+3)',
}

const STEP_APPEARS = [500, 2300, 4100, 5900]
const SUCCESS_AT   = 8000
const ERROR_AT     = 6000

export default function CertificateProcessing() {
  const navigate  = useNavigate()
  const { id }    = useParams()
  const location  = useLocation()

  // ?demo=error в URL — показать состояние ошибки для демо
  const forceError = new URLSearchParams(location.search).get('demo') === 'error'

  const [step,  setStep]  = useState(-1)
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    const t = []
    STEP_APPEARS.forEach((d, i) => t.push(setTimeout(() => setStep(i), d)))
    if (forceError) {
      t.push(setTimeout(() => setPhase('error'), ERROR_AT))
    } else {
      t.push(setTimeout(() => setPhase('success'), SUCCESS_AT))
    }
    return () => t.forEach(clearTimeout)
  }, [forceError])

  if (phase === 'error') {
    return (
      <div className="cp cp--error">
        <div className="cp__err-icon">
          <AlertCircle size={30} strokeWidth={1.5} />
        </div>
        <h1 className="cp__err-title">Не удалось выпустить сертификат</h1>
        <p className="cp__err-sub">
          Произошла техническая ошибка при обработке запроса. Попробуйте ещё раз или обратитесь в поддержку.
        </p>
        <div className="cp__actions">
          <button
            className="cp__btn-primary"
            onClick={() => { setPhase('loading'); setStep(-1) }}
          >
            Попробовать снова
          </button>
          <button
            className="cp__btn-secondary"
            onClick={() => navigate('/support/new')}
          >
            Написать в поддержку
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'success') {
    return (
      <div className="cp cp--success">
        <div className="cp__ok-icon">
          <ShieldCheck size={30} strokeWidth={1.5} />
        </div>
        <h1 className="cp__ok-title">Сертификат создан!</h1>
        <p className="cp__ok-sub">
          Ваше произведение успешно зарегистрировано в системе WriRead.
        </p>

        <div className="cp__cert-card">
          <div className="cp__cert-row">
            <span className="cp__cert-label">Номер сертификата</span>
            <span className="cp__cert-num">{CERT.number}</span>
          </div>
          <div className="cp__cert-sep" />
          <div className="cp__cert-row">
            <span className="cp__cert-label">Дата и время создания</span>
            <span className="cp__cert-val">{CERT.date}</span>
          </div>
        </div>

        <div className="cp__actions">
          <button
            className="cp__btn-primary"
            onClick={() => navigate(`/certificates/${id || 1}`)}
          >
            Посмотреть сертификат
          </button>
          <button
            className="cp__btn-secondary"
            onClick={() => navigate('/certificates')}
          >
            Цифровые сертификаты
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="cp cp--loading">
      <div className="cp__spinner-wrap">
        <div className="cp__spinner-ring" />
        <div className="cp__spinner-icon">
          <ShieldCheck size={26} strokeWidth={1.5} />
        </div>
      </div>

      <h2 className="cp__load-title">Оформляем сертификат</h2>

      <div className="cp__step-wrap">
        {step >= 0 && (
          <p key={step} className="cp__step-text">
            {STEPS[step]}
          </p>
        )}
      </div>

      <p className="cp__demo-hint" onClick={() => navigate(`/certificates/processing/${id}?demo=error`)}>
        Симулировать ошибку →
      </p>
    </div>
  )
}
