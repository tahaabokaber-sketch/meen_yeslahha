import { useState } from 'react';
import { Search, Filter, Eye, CheckCircle2, XCircle, Clock, Wrench } from 'lucide-react';
import { mockRequests } from '../../data/mockData';
import { motion } from 'framer-motion';

const STATUS_COLORS: Record<string, string> = {
  'قيد الانتظار': 'bg-yellow-100 text-yellow-700',
  'تم القبول': 'bg-blue-100 text-blue-700',
  'جاري التنفيذ': 'bg-indigo-100 text-indigo-700',
  'مكتملة': 'bg-green-100 text-green-700',
  'ملغاة': 'bg-red-100 text-red-700',
};

const URGENCY_COLORS: Record<string, string> = {
  'عادي': 'bg-gray-100 text-gray-600',
  'عاجل': 'bg-orange-100 text-orange-700',
  'طارئ': 'bg-red-100 text-red-700',
};

const ALL_REQUESTS = [
  ...mockRequests,
  { id: 'REQ-1003', customerId: 'c2', technicianId: 't2', serviceId: '2', title: 'تسريب في الحمام', description: 'تسريب من تحت الحوض.', urgency: 'عاجل' as const, location: { governorate: 'الجيزة', city: 'المهندسين', area: 'الدقي', details: 'شارع 5' }, preferredDate: '2023-11-23', preferredTime: '09:00 AM', status: 'جاري التنفيذ' as const, createdAt: '2023-11-22T07:00:00Z', price: 180 },
  { id: 'REQ-1004', customerId: 'c3', serviceId: '8', title: 'تنظيف شامل للشقة', description: 'تنظيف شقة 3 غرف', urgency: 'عادي' as const, location: { governorate: 'القاهرة', city: 'المعادي', area: 'دجلة', details: 'برج النيل' }, preferredDate: '2023-11-25', preferredTime: '11:00 AM', status: 'قيد الانتظار' as const, createdAt: '2023-11-22T10:00:00Z' },
];

export default function AdminRequests() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = ALL_REQUESTS.filter(req => {
    const matchSearch = req.title.includes(search) || req.id.includes(search);
    const matchStatus = statusFilter === 'all' || req.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = [
    { label: 'إجمالي الطلبات', value: ALL_REQUESTS.length, color: 'text-primary-600', bg: 'bg-primary-50', icon: Wrench },
    { label: 'قيد الانتظار', value: ALL_REQUESTS.filter(r => r.status === 'قيد الانتظار').length, color: 'text-yellow-600', bg: 'bg-yellow-50', icon: Clock },
    { label: 'مكتملة', value: ALL_REQUESTS.filter(r => r.status === 'مكتملة').length, color: 'text-green-600', bg: 'bg-green-50', icon: CheckCircle2 },
    { label: 'ملغاة', value: ALL_REQUESTS.filter(r => r.status === 'ملغاة').length, color: 'text-red-600', bg: 'bg-red-50', icon: XCircle },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">إدارة الطلبات</h1>
        <p className="text-gray-500">عرض ومتابعة جميع طلبات الخدمة</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${s.bg}`}>
              <s.icon size={20} className={s.color} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="بحث برقم الطلب أو العنوان..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pr-9 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            {['all', 'قيد الانتظار', 'جاري التنفيذ', 'مكتملة'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === s ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {s === 'all' ? 'الكل' : s}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.length === 0 && (
            <div className="p-12 text-center text-gray-400">لا توجد طلبات بهذا الفلتر</div>
          )}
          {filtered.map(req => (
            <div key={req.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <Wrench size={18} className="text-primary-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-400 font-mono">{req.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${URGENCY_COLORS[req.urgency] || ''}`}>{req.urgency}</span>
                  </div>
                  <p className="font-bold text-gray-900">{req.title}</p>
                  <p className="text-sm text-gray-500">{req.location.governorate} · {req.location.city} · {new Date(req.createdAt).toLocaleDateString('ar-EG')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-3 py-1 rounded-full font-bold ${STATUS_COLORS[req.status] || ''}`}>{req.status}</span>
                <button className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-xl px-3 py-1.5 hover:bg-gray-50 transition-colors">
                  <Eye size={14} /> عرض
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
