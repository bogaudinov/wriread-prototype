import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import '../styles/cover-variants.css'

function ImageIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="m3 16 5-5 4 4 3-3 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function CoverVariants() {
  const navigate = useNavigate()

  return (
    <div className="cv">
      <header className="cv__header">
        <button className="cv__back" onClick={() => navigate('/create')}>
          <ChevronLeft size={22} strokeWidth={2} />
        </button>
        <span className="cv__title">Добавить обложку</span>
        <span style={{ minWidth: 40 }} />
      </header>

      <div className="cv__list">
        {/* Variant 1 */}
        <div className="cv__item">
          <span className="cv__label">1</span>
          <button className="cv1__cover">
            <ImageIcon size={20} />
            <span>Добавить обложку</span>
          </button>
        </div>

        <div className="cv__divider" />

        {/* Variant 2 */}
        <div className="cv__item">
          <span className="cv__label">2</span>
          <span className="cv2__line" />
          <button className="cv2__cover">
            <ImageIcon size={18} />
            <span>Добавить обложку</span>
          </button>
        </div>

        <div className="cv__divider" />

        {/* Variant 3 */}
        <div className="cv__item">
          <span className="cv__label">3</span>
          <button className="cv3__cover">
            <ImageIcon size={20} />
            <span>Добавить обложку</span>
          </button>
        </div>

        <div className="cv__divider" />

        {/* Variant 4 */}
        <div className="cv__item">
          <span className="cv__label">4</span>
          <button className="cv4__cover">
            <div className="cv4__circle">
              <ImageIcon size={22} />
            </div>
            <span>Добавить обложку</span>
          </button>
        </div>

        <div className="cv__divider" />

        {/* Variant 5 */}
        <div className="cv__item">
          <span className="cv__label">5</span>
          <button className="cv5__cover">
            <span className="cv5__plus">+</span>
            <span>Добавить обложку</span>
          </button>
        </div>

        <div className="cv__divider" />

        {/* Variant 6 */}
        <div className="cv__item">
          <span className="cv__label">6</span>
          <button className="cv6__cover">
            <ImageIcon size={18} />
            <span>Добавить обложку</span>
          </button>
        </div>
      </div>
    </div>
  )
}
