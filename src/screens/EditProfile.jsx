import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronRight, Check, Camera } from 'lucide-react'
import BottomSheet from '../components/BottomSheet.jsx'
import '../styles/edit-profile.css'

export default function EditProfile() {
  const navigate = useNavigate()
  const [name, setName] = useState('Елена Морозова')
  const [birthdate, setBirthdate] = useState('')
  const [about, setAbout] = useState('Пишу рассказы и заметки о жизни. Люблю тишину, книги и кафе.')
  const [link, setLink] = useState('')
  const [role, setRole] = useState('Не указано')
  const [gender, setGender] = useState('Не указано')
  const [showRoleSheet, setShowRoleSheet] = useState(false)
  const [showGenderSheet, setShowGenderSheet] = useState(false)

  return (
    <div className="edit-profile">
      <header className="edit-profile__header">
        <button className="edit-profile__cancel" onClick={() => navigate(-1)}>
          Отмена
        </button>
        <span className="edit-profile__title">Редактировать профиль</span>
        <button className="edit-profile__save" onClick={() => navigate(-1)}>
          Готово
        </button>
      </header>

      <div className="edit-profile__scroll">

        {/* Фото */}
        <div className="edit-profile__photo-wrap">
          <div className="edit-profile__avatar">
            <div className="edit-profile__camera">
              <Camera size={13} strokeWidth={2} />
            </div>
          </div>
          <span className="edit-profile__photo-hint">Изменить фото</span>
        </div>

        {/* Основное */}
        <div className="edit-profile__section">
          <span className="edit-profile__section-label">Основное</span>
          <div className="edit-profile__group">
            <div className="edit-profile__field">
              <label className="edit-profile__field-label">Имя</label>
              <input
                className="edit-profile__input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя"
              />
            </div>
            <div className="edit-profile__field edit-profile__field--last">
              <label className="edit-profile__field-label">Дата рождения</label>
              <input
                className="edit-profile__input"
                value={birthdate}
                onChange={(e) => setBirthdate(e.target.value)}
                placeholder="дд.мм.гггг"
              />
            </div>
          </div>
        </div>

        {/* О себе */}
        <div className="edit-profile__section">
          <span className="edit-profile__section-label">О себе</span>
          <div className="edit-profile__group">
            <div className="edit-profile__field edit-profile__field--last">
              <textarea
                className="edit-profile__textarea"
                value={about}
                onChange={(e) => { if (e.target.value.length <= 150) setAbout(e.target.value) }}
                placeholder="Расскажите о себе..."
                rows={3}
                maxLength={150}
              />
              <span className="edit-profile__counter">{about.length} / 150</span>
            </div>
          </div>
        </div>

        {/* Ссылка */}
        <div className="edit-profile__section">
          <span className="edit-profile__section-label">Ссылка</span>
          <div className="edit-profile__group">
            <div className="edit-profile__field edit-profile__field--last">
              <label className="edit-profile__field-label">URL</label>
              <input
                className="edit-profile__input"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://"
              />
            </div>
          </div>
        </div>

        {/* Роль + Пол — select-rows */}
        <div className="edit-profile__section">
          <span className="edit-profile__section-label">Профиль</span>
          <div className="edit-profile__group">
            <button className="edit-profile__select-row" onClick={() => setShowRoleSheet(true)}>
              <span className="edit-profile__select-label">Роль</span>
              <span className="edit-profile__select-value">{role}</span>
              <ChevronRight size={16} strokeWidth={1.8} />
            </button>
            <button className="edit-profile__select-row edit-profile__select-row--last" onClick={() => setShowGenderSheet(true)}>
              <span className="edit-profile__select-label">Пол</span>
              <span className="edit-profile__select-value">{gender}</span>
              <ChevronRight size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>

      </div>

      {/* Роль bottom sheet */}
      {showRoleSheet && (
        <BottomSheet onClose={() => setShowRoleSheet(false)}>
          <BottomSheet.Title>Роль</BottomSheet.Title>
          <BottomSheet.Group>
            {['Не указано', 'Автор', 'Читатель'].map((r) => (
              <BottomSheet.Item
                key={r}
                icon={<Check size={18} strokeWidth={2.2} />}
                radio
                selected={role === r}
                onClick={() => { setRole(r); setShowRoleSheet(false) }}
              >
                {r}
              </BottomSheet.Item>
            ))}
          </BottomSheet.Group>
        </BottomSheet>
      )}

      {/* Пол bottom sheet */}
      {showGenderSheet && (
        <BottomSheet onClose={() => setShowGenderSheet(false)}>
          <BottomSheet.Title>Пол</BottomSheet.Title>
          <BottomSheet.Group>
            {['Не указано', 'Мужской', 'Женский'].map((g) => (
              <BottomSheet.Item
                key={g}
                icon={<Check size={18} strokeWidth={2.2} />}
                radio
                selected={gender === g}
                onClick={() => { setGender(g); setShowGenderSheet(false) }}
              >
                {g}
              </BottomSheet.Item>
            ))}
          </BottomSheet.Group>
        </BottomSheet>
      )}

    </div>
  )
}
