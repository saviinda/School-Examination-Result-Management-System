import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { LayoutDashboard, Users, BookOpen, Calendar, Award, Mail, LogOut, ShieldAlert, GraduationCap } from 'lucide-react';

export default function AdminLayout({ children, activePage }) {
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem('admin_session');
    if (!session) {
      router.push('/');
    } else {
      setAdmin(JSON.parse(session));
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-xs text-slate-500">
        Loading secure administrator console...
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Student Registry', path: '/dashboard/students', icon: Users },
    { name: 'Subject Catalog', path: '/dashboard/subjects', icon: BookOpen },
    { name: 'Exams Timetable', path: '/dashboard/exams', icon: Calendar },
    { name: 'Marks & Results', path: '/dashboard/results', icon: Award },
    { name: 'Messages Inbox', path: '/dashboard/messages', icon: Mail }
  ];

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-200">
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-900 bg-slate-950 flex flex-col justify-between shrink-0">
        <div className="p-6 space-y-8">
          
          {/* Logo */}
          <div className="flex items-center space-x-2.5">
            <div className="rounded-lg bg-emerald-600 p-1.5 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="font-outfit text-md font-bold tracking-tight text-white">
              Apex Console
            </span>
            <span className="text-[9px] font-extrabold uppercase tracking-wide bg-emerald-950 border border-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded">
              Admin
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.name;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-3 rounded-xl px-4 py-3 text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-emerald-950/40 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Profile/Logout Box */}
        <div className="p-4 border-t border-slate-900 space-y-3">
          <div className="flex items-center space-x-2 px-2">
            <div className="h-8 w-8 rounded-full bg-emerald-900/60 border border-emerald-500/20 flex items-center justify-center font-bold text-emerald-300 text-xs uppercase shrink-0">
              {admin?.username?.charAt(0) || 'A'}
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate">{admin?.username || 'System Admin'}</p>
              <p className="text-[10px] text-slate-500 truncate">{admin?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 rounded-xl bg-slate-900 hover:bg-red-950/30 hover:text-red-400 border border-slate-800 hover:border-red-900/20 py-2.5 text-xs font-bold tracking-wide transition-all text-slate-300"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Top Header Bar */}
        <header className="h-16 border-b border-slate-900 flex items-center justify-between px-8 bg-slate-950/60 backdrop-blur">
          <h2 className="font-outfit text-lg font-black text-white">{activePage} Control Desk</h2>
          <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-[10px] text-slate-400">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-500 shrink-0 animate-pulse" />
            <span>Active Session Encrypted</span>
          </div>
        </header>

        {/* Dynamic Inner Component */}
        <main className="flex-grow p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
