import { useLocation, useNavigate } from 'react-router-dom'

export interface NavItem {
  label: string
  path: string
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/' },
  { label: 'Analyst Tool', path: '/analyst' },
  { label: 'Project History', path: '/projects' },
]

export function useNavBar() {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  const goTo = (path: string) => navigate(path)

  return { navItems: NAV_ITEMS, isActive, goTo }
}
