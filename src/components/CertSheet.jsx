import { useNavigate } from 'react-router-dom'
import BottomSheet from './BottomSheet.jsx'
import { formatCertDate } from '../utils/date.js'
import '../styles/cert-sheet.css'

export default function CertSheet({ post, onClose }) {
  const navigate = useNavigate()
  if (!post?.cert) return null
  const { cert } = post

  return (
    <BottomSheet onClose={onClose}>
      <BottomSheet.Title>Цифровой сертификат</BottomSheet.Title>
      <p className="cert-sh__sub">Подтверждает авторство и фиксирует дату создания произведения в системе WriRead.</p>

      <div className="cert-sh__card">
        <div className="cert-sh__row">
          <span className="cert-sh__label">Произведение</span>
          <span className="cert-sh__value">{post.title}</span>
        </div>
        <div className="cert-sh__sep" />
        <div className="cert-sh__row">
          <span className="cert-sh__label">Автор</span>
          <span className="cert-sh__value">{cert.author}</span>
        </div>
        <div className="cert-sh__sep" />
        <div className="cert-sh__row">
          <span className="cert-sh__label">Номер сертификата</span>
          <span className="cert-sh__value">{cert.certId}</span>
        </div>
        <div className="cert-sh__sep" />
        <div className="cert-sh__row">
          <span className="cert-sh__label">Дата фиксации</span>
          <span className="cert-sh__value">{formatCertDate(cert.createdAt)}</span>
        </div>
      </div>

    </BottomSheet>
  )
}
