// Shared module-level state для тикетов поддержки
// Мутируется addTicket(), Support.jsx читает при каждом монтировании

export const TICKETS = [
  { id: 1, category: 'Технические проблемы', subject: 'Не загружается обложка произведения', createdAt: '2026-06-03T12:00:00', status: 'answer' },
  { id: 2, category: 'Цифровые сертификаты', subject: 'Сертификат не отображается в списке', createdAt: '2026-06-01T12:00:00', status: 'closed' },
  { id: 3, category: 'Предложить идею',       subject: 'Добавить экспорт в EPUB',             createdAt: '2026-05-28T12:00:00', status: 'open'   },
]

let nextId = 4

export function addTicket({ category, subject }) {
  TICKETS.unshift({ id: nextId++, category, subject, createdAt: new Date().toISOString(), status: 'open' })
}
