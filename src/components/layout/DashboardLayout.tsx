import { useState } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { Menu, X, Wrench, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../../context/AuthContext';

interface SidebarItem {
  name: string;
  path: string;
  icon: any;
}

interface DashboardLayoutProps {
  items: SidebarItem[];
  userRole: 'customer' | 'technician' | 'admin';
  userName: string;
}

export default function DashboardLayout({ items, userRole, userName }: DashboardLayoutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const displayName = user?.name || userName;
  const displayAvatar = user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=random&color=fff`;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const isActive = (path: string) => {
    if (path.split('/').length > 2 && location.pathname.startsWith(path)) {
       return true;
    }
    return location.pathname === path;
  };

  const getRoleBadge = () => {
    switch (userRole) {
      case 'customer': return { text: 'عميل', color: 'bg-blue-100 text-blue-700' };
      case 'technician': return { text: 'فني', color: 'bg-amber-100 text-amber-700' };
      case 'admin': return { text: 'مدير', color: 'bg-red-100 text-red-700' };
    }
  };

  const roleBadge = getRoleBadge();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary-600 text-white p-1.5 rounded-lg">
            <Wrench size={20} />
          </div>
          <span className="font-bold text-xl text-gray-900 tracking-tight">مين يصلحها؟</span>
        </Link>
        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-900/50 z-40" onClick={() => setIsOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={clsx(
        "fixed md:sticky top-0 right-0 z-50 h-screen w-64 bg-white border-l border-gray-200 flex flex-col transition-transform duration-300 ease-in-out shrink-0",
        isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"
      )}>
        
        <div className="p-6 border-b border-gray-100 hidden md:flex items-center gap-2">
          <div className="bg-primary-600 text-white p-2 rounded-xl">
            <Wrench size={24} />
          </div>
          <span className="font-bold text-2xl text-gray-900 tracking-tight">مين يصلحها؟</span>
        </div>

        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <img src={displayAvatar} alt={displayName} className="w-12 h-12 rounded-full" />
            <div>
              <p className="font-bold text-gray-900 truncate max-w-[120px]">{displayName}</p>
              <span className={clsx("text-xs px-2 py-0.5 rounded-md font-bold", roleBadge.color)}>
                {roleBadge.text}
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                isActive(item.path)
                  ? "bg-primary-50 text-primary-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon size={20} className={isActive(item.path) ? "text-primary-600" : "text-gray-400"} />
              {item.name}
            </Link>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
            <LogOut size={20} />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col">
        <div className="flex-1 p-4 sm:p-8 overflow-auto">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
