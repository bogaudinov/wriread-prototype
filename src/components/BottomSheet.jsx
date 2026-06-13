import '../styles/bottom-sheet.css'

/**
 * BottomSheet — универсальный компонент для всплывающих панелей снизу.
 *
 * Использование:
 *
 *   <BottomSheet onClose={() => setOpen(false)}>
 *     <BottomSheet.Title>Заголовок</BottomSheet.Title>
 *
 *     <BottomSheet.Group>
 *       <BottomSheet.Item icon={<LinkIcon />} onClick={fn}>
 *         Копировать ссылку
 *       </BottomSheet.Item>
 *       <BottomSheet.Item icon={<BookmarkIcon />} onClick={fn}>
 *         Сохранить в закладки
 *       </BottomSheet.Item>
 *     </BottomSheet.Group>
 *
 *     <BottomSheet.Group>
 *       <BottomSheet.Item icon={<TrashIcon />} danger onClick={fn}>
 *         Удалить
 *       </BottomSheet.Item>
 *     </BottomSheet.Group>
 *   </BottomSheet>
 *
 * Props BottomSheet:
 *   onClose   — функция закрытия (клик по оверлею)
 *   zIndex    — опционально, по умолчанию 200
 *   children  — содержимое
 *
 * BottomSheet.Description — необязательный подзаголовок под Title:
 *   <BottomSheet.Title>Сохранить черновик?</BottomSheet.Title>
 *   <BottomSheet.Description>Запись не будет опубликована…</BottomSheet.Description>
 *
 * Props Item:
 *   icon      — React-элемент иконки (справа)
 *   onClick   — обработчик клика
 *   danger    — красный стиль (деструктивные действия)
 *   selected  — для radio-списков: показывает галочку
 *   radio     — включает режим radio (галочка скрыта пока не selected)
 */

function BottomSheet({ onClose, zIndex = 200, children }) {
  return (
    <div
      className="sheet-overlay"
      style={{ zIndex }}
      onClick={onClose}
    >
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet__handle" />
        {children}
      </div>
    </div>
  )
}

function Title({ children }) {
  return <p className="sheet__title">{children}</p>
}

function Description({ children }) {
  return <p className="sheet__desc">{children}</p>
}

function Group({ children }) {
  return <div className="sheet__group">{children}</div>
}

function Item({ children, icon, onClick, danger = false, radio = false, selected = false }) {
  const cls = [
    'sheet__item',
    danger  && 'sheet__item--danger',
    radio   && 'sheet__item--radio',
    selected && 'is-selected',
  ].filter(Boolean).join(' ')

  return (
    <button className={cls} onClick={onClick}>
      <span>{children}</span>
      {icon && <span className="sheet__item-icon">{icon}</span>}
    </button>
  )
}

BottomSheet.Title       = Title
BottomSheet.Description = Description
BottomSheet.Group       = Group
BottomSheet.Item        = Item

export default BottomSheet
