import { cookies } from 'next/headers'
import Link from 'next/link'
import { LayoutDashboard, Settings, Briefcase, MessagesSquare, LogOut, Factory, Zap } from 'lucide-react'
import { logout } from './actions'

const navLinks = [
  { href: '/admin', icon: LayoutDashboard, label: 'Genel Bakış' },
  { href: '/admin/settings', icon: Settings, label: 'Site Ayarları' },
  { href: '/admin/projects', icon: Briefcase, label: 'Projeler' },
  { href: '/admin/services', icon: Factory, label: 'Hizmetler' },
  { href: '/admin/messages', icon: MessagesSquare, label: 'Mesajlar' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const token = cookieStore.get('adminSession')?.value

  if (!token) {
    return <>{children}</>
  }

  return (
    <div className="flex min-h-screen premium-admin font-sans bg-white" style={{ backgroundColor: '#ffffff' }}>
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 shrink-0 hidden md:flex flex-col h-screen overflow-y-auto z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
        
        {/* Logo Section */}
        <div className="h-16 flex items-center px-6 gap-3 mb-2 border-b border-slate-100">
           <Zap className="h-6 w-6 text-[var(--admin-accent)] drop-shadow-md" />
           <span className="font-bold text-slate-900 text-lg tracking-tight">Gase <span className="text-[var(--admin-accent)]">Admin</span></span>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navLinks.map(({ href, icon: Icon, label }) => (
            <Link 
              key={href} 
              href={href} 
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 text-slate-500 hover:bg-slate-100/80 hover:text-slate-900 hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)] group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-100/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <Icon className="h-5 w-5 text-slate-400 group-hover:text-[var(--admin-accent)] transition-all duration-300 relative z-10" />
              <span className="relative z-10">{label}</span>
            </Link>
          ))}
        </nav>

        {/* User / Bottom Section */}
        <div className="p-4 border-t border-slate-100">
          <form action={logout}>
            <button type="submit" className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300 group">
              <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              Çıkış Yap
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto bg-white min-h-screen relative z-10">
        <div className="p-8 relative z-10">
           {children}
        </div>
      </main>
    </div>
  )
}
