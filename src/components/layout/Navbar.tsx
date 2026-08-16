import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Wrench, ChevronDown, LogOut, LayoutDashboard, User } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../context/AuthContext';

const DASHBOARD_PATHS: Record<UserRole, string> = {
  customer: '/dashboard',
  technician: '/technician/dashboard',
  admin: '/admin',
};

const ROLE_LABELS: Record<UserRole, string> = {
  customer: 'عميل',
  technician: 'فني',
  admin: 'مدير النظام',
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الخدمات', path: '/services' },
    { name: 'الفنيون', path: '/technicians' },
    { name: 'كيف تعمل المنصة؟', path: '/how-it-works' },
    { name: 'عن المشروع', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/', { replace: true });
  };

  const profilePath = user?.role === 'technician'
    ? '/technician/profile'
    : user?.role === 'admin'
    ? '/admin/settings'
    : '/dashboard/profile';

  return (
    <nav className={clsx(
      'fixed top-0 w-full z-50 transition-all duration-300 border-b',
      scrolled
        ? 'bg-white/80 backdrop-blur-xl border-gray-200/50 shadow-sm py-2'
        : 'bg-white border-transparent py-4'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-gradient-to-tr from-primary-600 to-indigo-500 text-white p-2.5 rounded-2xl shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform duration-300">
              <Wrench size={24} />
            </div>
            <span className="font-extrabold text-2xl text-slate-900 tracking-tight">مين يصلحها؟</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={clsx(
                    'px-4 py-2 rounded-full text-base font-medium transition-all duration-300',
                    isActive(link.path)
                      ? 'bg-primary-50 text-primary-700 font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-primary-600'
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-4 border-r border-gray-200 pr-6">
              {user ? (
                /* ─── Logged-in user dropdown ─── */
                <div className="relative" ref={dropdownRef}>
                  <button
                    id="user-menu-btn"
                    onClick={() => setDropdownOpen(v => !v)}
                    className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-xl transition-colors"
                  >
                    <img
                      src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-100"
                    />
                    <span className="font-bold text-slate-800 text-sm max-w-[110px] truncate">{user.name}</span>
                    <ChevronDown size={14} className={clsx('text-gray-400 transition-transform duration-200', dropdownOpen && 'rotate-180')} />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden z-50"
                      >
                        <div className="px-4 py-3 border-b border-gray-50">
                          <p className="font-bold text-gray-900 text-sm">{user.name}</p>
                          <p className="text-xs text-gray-400">{ROLE_LABELS[user.role]}</p>
                        </div>
                        <Link
                          to={DASHBOARD_PATHS[user.role]}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                        >
                          <LayoutDashboard size={16} /> لوحة التحكم
                        </Link>
                        <Link
                          to={profilePath}
                          onClick={() => setDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-700 transition-colors"
                        >
                          <User size={16} /> الملف الشخصي
                        </Link>
                        <div className="border-t border-gray-50 mt-1 pt-1">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <LogOut size={16} /> تسجيل الخروج
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /* ─── Guest buttons ─── */
                <>
                  <Link to="/login" className="text-slate-600 hover:text-primary-600 font-bold transition-colors">
                    تسجيل الدخول
                  </Link>
                  <Link
                    to="/register"
                    className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-600 transition-colors shadow-sm transform hover:-translate-y-0.5 duration-300"
                  >
                    اطلب فني الآن
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile: avatar + hamburger */}
          <div className="flex items-center gap-3 md:hidden">
            {user && (
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-100"
              />
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-2 bg-slate-50 rounded-xl"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-100 overflow-hidden shadow-xl absolute w-full"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={clsx(
                    'block px-4 py-3.5 rounded-2xl text-base font-bold transition-colors',
                    isActive(link.path)
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  )}
                >
                  {link.name}
                </Link>
              ))}

              <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col gap-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-2xl">
                      <img
                        src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random&color=fff`}
                        alt={user.name}
                        className="w-10 h-10 rounded-full ring-2 ring-primary-100"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{ROLE_LABELS[user.role]}</p>
                      </div>
                    </div>
                    <Link
                      to={DASHBOARD_PATHS[user.role]}
                      className="block text-center px-4 py-3.5 bg-primary-600 text-white font-bold rounded-2xl"
                    >
                      لوحة التحكم
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-center px-4 py-3.5 text-red-600 font-bold bg-red-50 rounded-2xl hover:bg-red-100 transition-colors"
                    >
                      تسجيل الخروج
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="block text-center px-4 py-3.5 text-slate-700 font-bold bg-slate-50 rounded-2xl hover:bg-slate-100"
                    >
                      تسجيل الدخول
                    </Link>
                    <Link
                      to="/register"
                      className="block text-center px-4 py-3.5 bg-slate-900 text-white font-bold rounded-2xl shadow-sm"
                    >
                      اطلب فني الآن
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
