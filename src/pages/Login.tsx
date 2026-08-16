import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Wrench, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';

const DASHBOARD_PATHS: Record<UserRole, string> = {
  customer: '/dashboard',
  technician: '/technician/dashboard',
  admin: '/admin',
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);
    if (!result.success) {
      setError(result.error || 'حدث خطأ، حاول مرة أخرى');
      return;
    }
    // Redirect to where user came from, or their dashboard
    const stored = localStorage.getItem('meenyeslahha_user');
    if (stored) {
      const user = JSON.parse(stored);
      const from = (location.state as any)?.from?.pathname || DASHBOARD_PATHS[user.role as UserRole];
      navigate(from, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-200/30 rounded-full blur-[100px] mix-blend-multiply pointer-events-none transform translate-x-1/3 -translate-y-1/3 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-[100px] mix-blend-multiply pointer-events-none transform -translate-x-1/3 translate-y-1/3 animate-blob" style={{ animationDelay: '2s' }}></div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sm:mx-auto sm:w-full sm:max-w-md z-10"
      >
        <Link to="/" className="flex items-center justify-center gap-3 mb-8 group">
          <div className="bg-gradient-to-tr from-primary-600 to-indigo-500 text-white p-3 rounded-2xl shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform duration-300">
            <Wrench size={28} />
          </div>
          <span className="font-extrabold text-3xl text-slate-900 tracking-tight">مين يصلحها؟</span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">
          تسجيل الدخول لحسابك
        </h2>
        <p className="mt-3 text-center text-sm text-slate-600">
          أو{' '}
          <Link to="/register" className="font-bold text-primary-600 hover:text-primary-700 transition-colors">
            إنشاء حساب جديد
          </Link>
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10"
      >
        <div className="glass-card py-10 px-4 sm:rounded-[2rem] sm:px-10">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                البريد الإلكتروني أو رقم الهاتف
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="block w-full pr-12 border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm bg-white/50 py-4 border outline-none px-4 transition-all hover:bg-white"
                  placeholder="أدخل البريد أو رقم الهاتف"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                كلمة المرور
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="block w-full pr-12 border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm bg-white/50 py-4 border outline-none px-4 transition-all hover:bg-white"
                  placeholder="أدخل كلمة المرور"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl text-sm font-medium">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            {/* Demo credentials hint */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-700">حسابات تجريبية:</p>
              <p>عميل: customer@demo.com / 123456</p>
              <p>فني: tech@demo.com / 123456</p>
              <p>أدمن: admin@demo.com / admin123</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="mr-2 block text-sm font-medium text-slate-700 cursor-pointer">
                  تذكرني
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-bold text-primary-600 hover:text-primary-700 transition-colors">
                  نسيت كلمة المرور؟
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent rounded-2xl shadow-lg shadow-primary-500/30 text-base font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> جاري تسجيل الدخول...</> : 'تسجيل الدخول'}
              </button>
            </div>
          </form>
          
          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
              <ArrowRight size={16} />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
