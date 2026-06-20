import { Menu, LogOut, UserCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export default function Header({ onMenu }) {
  const { user, logout } = useAuth()
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-100 bg-white px-4 lg:px-6">
      <button className="text-slate-600 lg:hidden" onClick={onMenu}>
        <Menu />
      </button>
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm">
          <UserCircle className="text-slate-400" />
          <div className="hidden sm:block">
            <p className="font-medium leading-tight">
              {user?.role === 'admin' ? 'Administrator' : 'Customer'}
            </p>
            <p className="text-xs capitalize text-slate-400">{user?.role}</p>
          </div>
        </div>
        <button onClick={logout} className="btn btn-secondary px-3 py-1.5">
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}
