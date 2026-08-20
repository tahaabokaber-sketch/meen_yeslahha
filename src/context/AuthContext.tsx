import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type UserRole = 'customer' | 'technician' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  specialty?: string; // for technicians
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<AuthUser>) => void;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  specialty?: string;
}

// Mock users for demo
const MOCK_USERS: (AuthUser & { password: string })[] = [
  {
    id: 'c1',
    name: 'طارق إبراهيم',
    email: 'customer@demo.com',
    password: '123456',
    phone: '01012345678',
    role: 'customer',
    avatar: 'https://ui-avatars.com/api/?name=طارق+إبراهيم&background=3b82f6&color=fff',
  },
  {
    id: 't1',
    name: 'أحمد محمود',
    email: 'tech@demo.com',
    password: '123456',
    phone: '01123456789',
    role: 'technician',
    specialty: 'كهرباء',
    avatar: 'https://ui-avatars.com/api/?name=أحمد+محمود&background=f59e0b&color=fff',
  },
  {
    id: 'a1',
    name: 'مدير النظام',
    email: 'admin@demo.com',
    password: 'admin123',
    phone: '01234567890',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=مدير+النظام&background=ef4444&color=fff',
  },
];

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'meenyeslahha_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));

    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!found) {
      setIsLoading(false);
      return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
    }

    const { password: _pw, ...authUser } = found;
    setUser(authUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(authUser));
    setIsLoading(false);
    return { success: true };
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const exists = MOCK_USERS.find(u => u.email === data.email);
    if (exists) {
      setIsLoading(false);
      return { success: false, error: 'البريد الإلكتروني مسجّل بالفعل' };
    }

    const newUser: AuthUser = {
      id: `u${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      specialty: data.specialty,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=random&color=fff`,
    };

    MOCK_USERS.push({ ...newUser, password: data.password });
    setUser(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateProfile = (data: Partial<AuthUser>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
