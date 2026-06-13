import { NavLink, useLocation } from 'react-router-dom'
import { Home, Bookmark, Bell, Plus } from 'lucide-react'
import { getUser, CURRENT_USER } from '../data/users.js'

const ME = getUser(CURRENT_USER)

export default function BottomBar() {
  const { pathname } = useLocation()
  const profileActive = pathname === '/profile' || pathname === `/profile/${CURRENT_USER}`

  return (
    <nav className="bottombar">
      <NavLink to="/feed" className="bottombar__item" aria-label="Лента">
        <Home size={22} strokeWidth={1.8} />
      </NavLink>
      <NavLink to="/bookmarks" className="bottombar__item" aria-label="Закладки">
        <Bookmark size={22} strokeWidth={1.8} />
      </NavLink>

      <NavLink to="/create" className="bottombar__add" aria-label="Добавить">
        <span className="bottombar__add-icon">
          <Plus size={22} strokeWidth={2.2} />
        </span>
      </NavLink>

      <NavLink to="/notifications" className="bottombar__item" aria-label="Уведомления">
        <Bell size={22} strokeWidth={1.8} />
      </NavLink>
      <NavLink to="/profile" className={`bottombar__item bottombar__item--avatar ${profileActive ? 'active' : ''}`} aria-label="Профиль">
        <img
          src={ME.avatar}
          alt=""
          className={`bottombar__avatar ${profileActive ? 'bottombar__avatar--active' : ''}`}
        />
      </NavLink>
    </nav>
  )
}
