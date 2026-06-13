import Backdrop from './Backdrop.jsx'

const isProd = import.meta.env.PROD

export default function PhoneFrame({ time = '9:41', backdrop = true, immersive = false, children }) {
  if (isProd) {
    return <div className="screen-body screen-body--full">{children}</div>
  }

  if (immersive) {
    return (
      <div className="stage">
        <div className="phone">
          <div className="notch" />
          <div className="phone__screen">
            <div className="screen-body">{children}</div>
            <div className="statusbar statusbar--overlay">
              <span>{time}</span>
              <span className="statusbar__icons">
                <Signal />
                <Wifi />
                <Battery />
              </span>
            </div>
          </div>
          <div className="home-indicator" />
        </div>
      </div>
    )
  }

  return (
    <div className="stage">
      <div className="phone">
        <div className="notch" />
        <div className="phone__screen">
          {backdrop && <Backdrop />}
          <div className={`statusbar${backdrop ? '' : ' statusbar--solid'}`}>
            <span>{time}</span>
            <span className="statusbar__icons">
              <Signal />
              <Wifi />
              <Battery />
            </span>
          </div>
          <div className="screen-body">{children}</div>
        </div>
        <div className="home-indicator" />
      </div>
    </div>
  )
}

function Signal() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="1" />
      <rect x="5" y="5" width="3" height="7" rx="1" />
      <rect x="10" y="2" width="3" height="10" rx="1" />
      <rect x="15" y="0" width="3" height="12" rx="1" />
    </svg>
  )
}
function Wifi() {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
      <path d="M8.5 1C5.3 1 2.4 2.3.2 4.4l1.5 1.5C3.5 4.1 5.9 3 8.5 3s5 1.1 6.8 2.9l1.5-1.5C14.6 2.3 11.7 1 8.5 1Z" />
      <path d="M8.5 5.5c-1.9 0-3.6.7-4.9 2l1.5 1.5c.9-.9 2.1-1.5 3.4-1.5s2.5.6 3.4 1.5l1.5-1.5c-1.3-1.3-3-2-4.9-2Z" />
      <circle cx="8.5" cy="10.5" r="1.5" />
    </svg>
  )
}
function Battery() {
  return (
    <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
      <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="currentColor" opacity="0.4" />
      <rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor" />
      <rect x="24" y="4" width="2" height="5" rx="1" fill="currentColor" opacity="0.4" />
    </svg>
  )
}
