import { useState } from 'react';
import { User, Phone, Mail, MapPin, Camera, Save, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const ROLE_LABELS: Record<string, { text: string; color: string }> = {
  customer: { text: 'عميل', color: 'bg-blue-100 text-blue-700' },
  technician: { text: 'فني', color: 'bg-amber-100 text-amber-700' },
  admin: { text: 'مدير النظام', color: 'bg-red-100 text-red-700' },
};

export default function CustomerProfile() {
  const { user, updateProfile } = useAuth();
  const roleBadge = ROLE_LABELS[user?.role || 'customer'];
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [governorate, setGovernorate] = useState('القاهرة');
  const [area, setArea] = useState('مدينة نصر');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 800));
    updateProfile({ name, phone, email });
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">الملف الشخصي</h1>
        <p className="text-gray-500">إدارة بياناتك الشخصية</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Avatar Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <img
                src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random&color=fff&size=200`}
                alt={user?.name}
                className="w-28 h-28 rounded-full object-cover ring-4 ring-primary-100"
              />
              <button className="absolute bottom-0 left-0 bg-primary-600 text-white p-2 rounded-full shadow-lg hover:bg-primary-700 transition-colors">
                <Camera size={14} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <span className={`mt-2 text-sm px-3 py-1 rounded-full font-medium ${roleBadge.color}`}>{roleBadge.text}</span>
            <div className="mt-6 w-full space-y-3 text-sm text-right">
              <div className="flex items-center gap-2 text-gray-600">
                <Mail size={15} className="text-gray-400 flex-shrink-0" />
                <span className="truncate">{user?.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Phone size={15} className="text-gray-400 flex-shrink-0" />
                <span>{user?.phone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSave} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">البيانات الشخصية</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">الاسم بالكامل</label>
                <div className="relative">
                  <User size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text" value={name} onChange={e => setName(e.target.value)} required
                    className="w-full pr-10 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                <div className="relative">
                  <Phone size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel" value={phone} onChange={e => setPhone(e.target.value)} required
                    className="w-full pr-10 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
              <div className="relative">
                <Mail size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full pr-10 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">المحافظة</label>
                <div className="relative">
                  <MapPin size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <select value={governorate} onChange={e => setGovernorate(e.target.value)}
                    className="w-full pr-10 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 appearance-none">
                    <option>القاهرة</option>
                    <option>الجيزة</option>
                    <option>الإسكندرية</option>
                    <option>المنوفية</option>
                    <option>الشرقية</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">المنطقة</label>
                <input
                  type="text" value={area} onChange={e => setArea(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              {saved && (
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                  <CheckCircle2 size={16} />
                  تم حفظ التغييرات بنجاح
                </div>
              )}
              <button
                type="submit"
                disabled={isSaving}
                className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-primary-700 transition-colors disabled:opacity-70"
              >
                {isSaving ? <><Loader2 size={16} className="animate-spin" /> جاري الحفظ...</> : <><Save size={16} /> حفظ التغييرات</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
