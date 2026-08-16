import { useState } from 'react';
import { Bell, Lock, Shield, Globe, Palette, Loader2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
  id: string;
}

function Toggle({ enabled, onChange, id }: ToggleProps) {
  return (
    <button
      id={id}
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? 'bg-primary-600' : 'bg-gray-200'}`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${enabled ? '-translate-x-6' : '-translate-x-1'}`} />
    </button>
  );
}

export default function Settings() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(true);
  const [requestUpdates, setRequestUpdates] = useState(true);
  const [offers, setOffers] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [isSavingPw, setIsSavingPw] = useState(false);
  const [pwSaved, setPwSaved] = useState(false);
  const [pwError, setPwError] = useState('');

  const handleChangePw = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');
    if (newPw !== confirmPw) { setPwError('كلمتا المرور غير متطابقتين'); return; }
    if (newPw.length < 6) { setPwError('كلمة المرور يجب أن تكون 6 أحرف على الأقل'); return; }
    setIsSavingPw(true);
    await new Promise(r => setTimeout(r, 800));
    setIsSavingPw(false);
    setPwSaved(true);
    setCurrentPw(''); setNewPw(''); setConfirmPw('');
    setTimeout(() => setPwSaved(false), 3000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">الإعدادات</h1>
        <p className="text-gray-500">تحكم في تفضيلاتك وخصوصيتك</p>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <div className="bg-blue-50 p-2 rounded-xl"><Bell size={20} className="text-blue-600" /></div>
          <div>
            <h2 className="font-bold text-gray-900">الإشعارات</h2>
            <p className="text-xs text-gray-500">تحكم في كيفية تلقي الإشعارات</p>
          </div>
        </div>
        <div className="space-y-5">
          {[
            { label: 'إشعارات البريد الإلكتروني', desc: 'استلام إشعارات عبر البريد', value: emailNotif, onChange: setEmailNotif, id: 'email-notif' },
            { label: 'الرسائل النصية', desc: 'استلام إشعارات عبر SMS', value: smsNotif, onChange: setSmsNotif, id: 'sms-notif' },
            { label: 'تحديثات الطلبات', desc: 'إشعار عند تغيير حالة طلبك', value: requestUpdates, onChange: setRequestUpdates, id: 'req-updates' },
            { label: 'العروض والخصومات', desc: 'إشعار بالعروض الخاصة', value: offers, onChange: setOffers, id: 'offers-notif' },
          ].map(item => (
            <div key={item.id} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <Toggle enabled={item.value} onChange={item.onChange} id={item.id} />
            </div>
          ))}
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <div className="bg-amber-50 p-2 rounded-xl"><Lock size={20} className="text-amber-600" /></div>
          <div>
            <h2 className="font-bold text-gray-900">تغيير كلمة المرور</h2>
            <p className="text-xs text-gray-500">حافظ على أمان حسابك</p>
          </div>
        </div>
        <form onSubmit={handleChangePw} className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الحالية</label>
            <input type="password" required value={currentPw} onChange={e => setCurrentPw(e.target.value)}
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">كلمة المرور الجديدة</label>
            <input type="password" required value={newPw} onChange={e => setNewPw(e.target.value)}
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">تأكيد كلمة المرور الجديدة</label>
            <input type="password" required value={confirmPw} onChange={e => setConfirmPw(e.target.value)}
              className="w-full border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
          </div>
          {pwError && <p className="text-red-600 text-sm">{pwError}</p>}
          {pwSaved && (
            <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
              <CheckCircle2 size={16} /> تم تغيير كلمة المرور بنجاح
            </div>
          )}
          <button type="submit" disabled={isSavingPw}
            className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-primary-700 transition-colors disabled:opacity-70">
            {isSavingPw ? <><Loader2 size={16} className="animate-spin" /> جاري الحفظ...</> : <><Lock size={16} /> تغيير كلمة المرور</>}
          </button>
        </form>
      </div>

      {/* Privacy */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
          <div className="bg-green-50 p-2 rounded-xl"><Shield size={20} className="text-green-600" /></div>
          <div>
            <h2 className="font-bold text-gray-900">الخصوصية والأمان</h2>
            <p className="text-xs text-gray-500">تحكم في بياناتك</p>
          </div>
        </div>
        <div className="space-y-4 text-sm">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <Globe size={18} className="text-gray-500" />
            <div>
              <p className="font-medium text-gray-900">إظهار الملف الشخصي للعامة</p>
              <p className="text-xs text-gray-500">يسمح للفنيين برؤية بياناتك الأساسية</p>
            </div>
            <Toggle enabled={true} onChange={() => {}} id="public-profile" />
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
            <Palette size={18} className="text-gray-500" />
            <div>
              <p className="font-medium text-gray-900">اللغة</p>
              <p className="text-xs text-gray-500">العربية (الإعداد الافتراضي)</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
