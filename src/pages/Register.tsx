import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { User, Wrench, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { mockCategories } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';

const DASHBOARD_PATHS: Record<UserRole, string> = {
  customer: '/dashboard',
  technician: '/technician/dashboard',
  admin: '/admin',
};

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'technician' ? 'technician' : 'customer';
  
  const [role, setRole] = useState<'customer' | 'technician'>(initialRole);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { register } = useAuth();

  useEffect(() => {
    setRole(initialRole);
  }, [initialRole]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('كلمتا المرور غير متطابقتين');
      return;
    }
    setIsSubmitting(true);
    const result = await register({ name, email, phone, password, role, specialty });
    setIsSubmitting(false);
    if (!result.success) {
      setError(result.error || 'حدث خطأ، حاول مرة أخرى');
      return;
    }
    navigate(DASHBOARD_PATHS[role], { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-primary-600 text-white p-2 rounded-xl">
            <Wrench size={24} />
          </div>
          <span className="font-bold text-2xl text-gray-900 tracking-tight">مين يصلحها؟</span>
        </Link>
        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
          إنشاء حساب جديد
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          لديك حساب بالفعل؟{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
            تسجيل الدخول
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-4 shadow-sm sm:rounded-2xl sm:px-10 border border-gray-100">
          
          {/* Role Selection */}
          <div className="mb-8">
            <p className="text-center font-bold text-gray-700 mb-4">عايز تستخدم المنصة كـ؟</p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setRole('customer')}
                className={`py-3 px-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                  role === 'customer' 
                    ? 'border-primary-600 bg-primary-50 text-primary-700' 
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                <User size={24} />
                <span className="font-bold">عميل</span>
              </button>
              <button
                onClick={() => setRole('technician')}
                className={`py-3 px-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                  role === 'technician' 
                    ? 'border-primary-600 bg-primary-50 text-primary-700' 
                    : 'border-gray-200 text-gray-500 hover:border-gray-300'
                }`}
              >
                <Wrench size={24} />
                <span className="font-bold">فني</span>
              </button>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">الاسم بالكامل</label>
                <input type="text" required value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-xl bg-gray-50 py-2.5 px-4 border outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">رقم الهاتف</label>
                <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-xl bg-gray-50 py-2.5 px-4 border outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">البريد الإلكتروني</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-xl bg-gray-50 py-2.5 px-4 border outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
            </div>

            {role === 'technician' && (
              <div>
                <label className="block text-sm font-medium text-gray-700">التخصص</label>
                <select required value={specialty} onChange={e => setSpecialty(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-xl bg-gray-50 py-2.5 px-4 border outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                  <option value="">اختر التخصص</option>
                  {mockCategories.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700">كلمة المرور</label>
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-xl bg-gray-50 py-2.5 px-4 border outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">تأكيد كلمة المرور</label>
                <input type="password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="mt-1 block w-full border-gray-300 rounded-xl bg-gray-50 py-2.5 px-4 border outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 px-4 py-3 rounded-xl text-sm font-medium">
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <><Loader2 size={16} className="animate-spin" /> جاري إنشاء الحساب...</> : 'إنشاء الحساب'}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900">
              <ArrowRight size={14} />
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
