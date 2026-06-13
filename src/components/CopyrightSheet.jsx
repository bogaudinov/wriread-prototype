import {
  ShieldCheck, User, CalendarDays, Hash,
  Scale, BadgeCheck, Smile, X, FileCheck, Info,
} from 'lucide-react'
import BottomSheet from './BottomSheet.jsx'
import '../styles/copyright-sheet.css'

export default function CopyrightSheet({ onClose }) {
  return (
    <BottomSheet onClose={onClose} zIndex={300}>
      <div className="cr-sheet">

        {/* Header */}
        <div className="cr-sheet__header">
          <div className="cr-sheet__header-icon">
            <ShieldCheck size={22} strokeWidth={1.6} />
          </div>
          <h2 className="cr-sheet__title">Авторское право подтверждено</h2>
          <button className="cr-sheet__close" onClick={onClose}>
            <X size={20} strokeWidth={2} />
          </button>
        </div>

        <div className="cr-sheet__body">

          {/* Группа 1 — Информация */}
          <div className="cr-group">
            <div className="cr-group__row">
              <span className="cr-group__icon"><User size={16} strokeWidth={1.6} /></span>
              <div className="cr-group__text">
                <span className="cr-group__label">Автор</span>
                <span className="cr-group__value">elle_writer</span>
              </div>
            </div>
            <div className="cr-group__row">
              <span className="cr-group__icon"><CalendarDays size={16} strokeWidth={1.6} /></span>
              <div className="cr-group__text">
                <span className="cr-group__label">Дата регистрации</span>
                <span className="cr-group__value">24 мая 2024 г.</span>
              </div>
            </div>
            <div className="cr-group__row cr-group__row--last">
              <span className="cr-group__icon"><Hash size={16} strokeWidth={1.6} /></span>
              <div className="cr-group__text">
                <span className="cr-group__label">Номер регистрации</span>
                <span className="cr-group__value">RU-2024-05-24-78421</span>
              </div>
            </div>
          </div>

          {/* Заголовок группы 2 — вне карточки */}
          <div className="cr-section-label">
            <span className="cr-section-label__icon"><Info size={22} strokeWidth={1.6} /></span>
            <span>Что даёт регистрация авторского права?</span>
          </div>

          {/* Группа 2 — Что даёт регистрация */}
          <div className="cr-group">
            <div className="cr-benefit">
              <span className="cr-benefit__icon"><Scale size={16} strokeWidth={1.6} /></span>
              <div>
                <p className="cr-benefit__name">Юридическая защита</p>
                <p className="cr-benefit__desc">Ваше произведение защищено законом и вы имеете полное право на его использование.</p>
              </div>
            </div>

            <div className="cr-benefit">
              <span className="cr-benefit__icon"><BadgeCheck size={16} strokeWidth={1.6} /></span>
              <div>
                <p className="cr-benefit__name">Подтверждение авторства</p>
                <p className="cr-benefit__desc">Регистрация подтверждает, что вы являетесь автором этого произведения.</p>
              </div>
            </div>

            <div className="cr-benefit cr-benefit--last">
              <span className="cr-benefit__icon"><Smile size={16} strokeWidth={1.6} /></span>
              <div>
                <p className="cr-benefit__name">Спокойствие за своё творчество</p>
                <p className="cr-benefit__desc">Вы можете спокойно делиться своими идеями, зная, что ваши права защищены.</p>
              </div>
            </div>
          </div>

          {/* Группа 3 — Сервис регистрации */}
          <div className="cr-group cr-group--footer">
            <span className="cr-group__footer-icon"><FileCheck size={16} strokeWidth={1.6} /></span>
            <p className="cr-group__footer-text">
              Регистрация произведения через сервис защиты авторских прав в соответствии с законодательством РФ
            </p>
          </div>

        </div>
      </div>
    </BottomSheet>
  )
}
