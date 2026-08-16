import { useState, createContext, useContext, ReactNode, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X, Bell } from 'lucide-react';

type NotifType = 'success' | 'error' | 'info';

interface Notification {
  id: string;
  type: NotifType;
  title: string;
  message?: string;
}

interface NotifContextType {
  notify: (type: NotifType, title: string, message?: string) => void;
}

const NotifContext = createContext<NotifContextType | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const notify = useCallback((type: NotifType, title: string, message?: string) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 4500);
  }, []);

  const dismiss = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));

  const ICONS = { success: CheckCircle2, error: AlertCircle, info: Info };
  const COLORS = {
    success: 'border-green-400 bg-green-50 text-green-800',
    error: 'border-red-400 bg-red-50 text-red-800',
    info: 'border-blue-400 bg-blue-50 text-blue-800',
  };
  const ICON_COLORS = { success: 'text-green-500', error: 'text-red-500', info: 'text-blue-500' };

  return (
    <NotifContext.Provider value={{ notify }}>
      {children}
      <div className="fixed bottom-6 left-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {notifications.map(n => {
            const Icon = ICONS[n.type];
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`pointer-events-auto border-r-4 rounded-2xl p-4 shadow-lg flex items-start gap-3 ${COLORS[n.type]}`}
              >
                <Icon size={20} className={`flex-shrink-0 mt-0.5 ${ICON_COLORS[n.type]}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{n.title}</p>
                  {n.message && <p className="text-xs mt-0.5 opacity-80">{n.message}</p>}
                </div>
                <button onClick={() => dismiss(n.id)} className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                  <X size={16} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </NotifContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotifContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider');
  return ctx;
}
