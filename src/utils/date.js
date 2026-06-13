/**
 * Форматирует дату по стандарту приложения:
 *   < 60 мин  →  "5 мин."
 *   < 24 ч    →  "10 ч."
 *   < 30 дн   →  "1 д."
 *   ≥ 30 дн   →  "01.04.26"
 *
 * @param {string|Date} date — ISO-строка или объект Date
 */
export function timeAgo(date) {
  const then = date instanceof Date ? date : new Date(date)
  const now  = new Date()
  const diffMs   = now - then
  const diffMin  = Math.floor(diffMs / 60_000)
  const diffHours = Math.floor(diffMs / 3_600_000)
  const diffDays  = Math.floor(diffMs / 86_400_000)

  if (diffMin  <  60) return `${Math.max(diffMin, 1)} мин.`
  if (diffHours < 24) return `${diffHours} ч.`
  if (diffDays  < 30) return `${diffDays} д.`

  const d = then.getDate().toString().padStart(2, '0')
  const m = (then.getMonth() + 1).toString().padStart(2, '0')
  const y = then.getFullYear().toString().slice(2)
  return `${d}.${m}.${y}`
}

/**
 * Форматирует ISO-дату как "dd.mm.yyyy, HH:MM:SS" — для сертификатов.
 * @param {string|Date} date
 */
export function formatCertDate(date) {
  const d = date instanceof Date ? date : new Date(date)
  const dd = d.getDate().toString().padStart(2, '0')
  const mm = (d.getMonth() + 1).toString().padStart(2, '0')
  const yyyy = d.getFullYear()
  const HH = d.getHours().toString().padStart(2, '0')
  const MM = d.getMinutes().toString().padStart(2, '0')
  const SS = d.getSeconds().toString().padStart(2, '0')
  return `${dd}.${mm}.${yyyy}, ${HH}:${MM}:${SS}`
}
