import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Zap, LayoutDashboard, CheckSquare, FolderKanban, User, Menu, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';

export default function AppLayout() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  const logout = useAuthStore((state) => state.logout);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ${
      isActive
        ? 'text-cf-primary bg-cf-primary/10 border-l-4 border-cf-primary'
        : 'text-slate-600 hover:text-cf-primary hover:bg-slate-50 border-l-4 border-transparent'
    } ${isExpanded ? 'justify-start' : 'md:justify-center md:px-0'}`;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-200 bg-white">
        <Link to="/dashboard" className="flex items-center gap-2 font-bold tracking-tight text-slate-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cf-primary">
            <Zap className="h-4 w-4 text-white" strokeWidth={3} />
          </div>
          <span className="text-sm uppercase tracking-wider">TeamTask</span>
        </Link>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-700">
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`${mobileMenuOpen ? 'flex' : 'hidden'} md:flex ${isExpanded ? 'md:w-64' : 'md:w-20'} flex-shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white md:sticky top-0 md:h-screen flex-col z-20 transition-all duration-300 ease-in-out relative`}>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="hidden md:flex absolute -right-3 top-6 h-7 w-7 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 z-50 shadow-sm transition-transform hover:scale-105"
        >
          {isExpanded ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </button>

        <div className={`hidden md:flex h-16 items-center border-b border-slate-200 flex-shrink-0 transition-all duration-300 ${isExpanded ? 'px-6 justify-start' : 'px-0 justify-center'}`}>
          <Link to="/dashboard" className="flex items-center gap-2 font-bold tracking-tight overflow-hidden text-slate-900">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-cf-primary">
              <Zap className="h-5 w-5 text-white" strokeWidth={3} />
            </div>
            <span className={`text-sm uppercase tracking-wider transition-all duration-300 ${isExpanded ? 'opacity-100 w-auto ml-2' : 'opacity-0 w-0 ml-0 overflow-hidden'}`}>
              TeamTask
            </span>
          </Link>
        </div>

        <nav className="flex-1 py-4 md:py-6 flex flex-col gap-1 overflow-y-auto overflow-x-hidden px-1">
          <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <LayoutDashboard className="h-5 w-5 flex-shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? 'opacity-100 w-auto ml-3' : 'md:opacity-0 md:w-0 md:hidden ml-0'}`}>Dashboard</span>
          </NavLink>
          <NavLink to="/tasks" className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <CheckSquare className="h-5 w-5 flex-shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? 'opacity-100 w-auto ml-3' : 'md:opacity-0 md:w-0 md:hidden ml-0'}`}>Tasks</span>
          </NavLink>
          {role !== 'developer' ? (
            <NavLink to="/projects" className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
              <FolderKanban className="h-5 w-5 flex-shrink-0" />
              <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? 'opacity-100 w-auto ml-3' : 'md:opacity-0 md:w-0 md:hidden ml-0'}`}>Projects</span>
            </NavLink>
          ) : null}
          <NavLink to="/profile" className={navLinkClass} onClick={() => setMobileMenuOpen(false)}>
            <User className="h-5 w-5 flex-shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? 'opacity-100 w-auto ml-3' : 'md:opacity-0 md:w-0 md:hidden ml-0'}`}>Profile</span>
          </NavLink>
        </nav>

        <div className={`p-4 md:p-6 border-t border-slate-200 flex-shrink-0 flex flex-col transition-all duration-300 ${isExpanded ? 'items-stretch' : 'md:items-center md:px-2'}`}>
          <div className={`mb-4 hidden md:block transition-all duration-300 ${isExpanded ? 'opacity-100 h-auto' : 'opacity-0 h-0 overflow-hidden mb-0'}`}>
            <div className="text-sm font-semibold text-slate-900 truncate">{user?.name}</div>
            <div className="text-xs font-medium uppercase tracking-wider text-cf-primary mt-1">
              {role}
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className={`flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-2 text-sm font-semibold text-slate-600 transition hover:border-cf-primary hover:text-cf-primary ${isExpanded ? 'w-full px-4' : 'md:w-10 md:h-10 md:p-0 md:rounded-full'}`}
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            <span className={`whitespace-nowrap transition-all duration-300 ${isExpanded ? 'opacity-100 w-auto' : 'md:opacity-0 md:w-0 md:hidden'}`}>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 md:h-screen md:overflow-y-auto">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
