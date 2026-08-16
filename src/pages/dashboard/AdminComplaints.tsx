import { useState } from 'react';
import { AlertTriangle, Search, Eye, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

type ComplaintStatus = 'جديدة' | 'قيد المعالجة' | 'محلولة' | 'مرفوضة';

interface Complaint {
  id: string;
  customerName: string;
  technicianName: string;
  subject: string;
  description: string;
  status: ComplaintStatus;
  date: string;
  priority: 'عالية' | 'متوسطة' | 'منخفضة';
}

const STATUS_COLORS: Record<ComplaintStatus, string> = {
  'جديدة': 'bg-blue-100 text-blue-700',
  'قيد المعالجة': 'bg-yellow-100 text-yellow-700',
  'محلولة': 'bg-green-100 text-green-700',
  'مرفوضة': 'bg-red-100 text-red-700',
};

const PRIORITY_COLORS: Record<string, string> = {
  'عالية': 'bg-red-100 text-red-700',
  'متوسطة': 'bg-orange-100 text-orange-700',
  'منخفضة': 'bg-gray-100 text-gray-600',
};

const MOCK_COMPLAINTS: Complaint[] = [
  { id: 'CMP-001', customerName: 'طارق إبراهيم', technicianName: 'أحمد محمود', subject: 'الفني لم يصل في الموعد المحدد', description: 'تأخر الفني لأكثر من ساعتين دون إبلاغ.', status: 'قيد المعالجة', date: '2023-11-21', priority: 'عالية' },
  { id: 'CMP-002', customerName: 'سامي حسن', technicianName: 'محمد سعيد', subject: 'جودة العمل غير مرضية', description: 'العمل لم يكن على المستوى المطلوب وعادت المشكلة.', status: 'جديدة', date: '2023-11-20', priority: 'عالية' },
  { id: 'CMP-003', customerName: 'نرمين فؤاد', technicianName: 'محمود عبدالسلام', subject: 'سعر أعلى من المتفق عليه', description: 'طلب الفني مبلغ إضافي غير متفق عليه مسبقاً.', status: 'محلولة', date: '2023-11-18', priority: 'متوسطة' },
  { id: 'CMP-004', customerName: 'خالد محمود', technicianName: 'كريم مصطفى', subject: 'سلوك غير لائق', description: 'تصرف الفني بطريقة غير احترافية.', status: 'مرفوضة', date: '2023-11-15', priority: 'منخفضة' },
];

export default function AdminComplaints() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus | 'all'>('all');
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS);

  const filtered = complaints.filter(c => {
    const matchSearch = c.customerName.includes(search) || c.subject.includes(search) || c.id.includes(search);
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const updateStatus = (id: string, status: ComplaintStatus) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">الشكاوى</h1>
        <p className="text-gray-500">متابعة ومعالجة شكاوى العملاء</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي الشكاوى', value: complaints.length, icon: AlertTriangle, color: 'text-primary-600', bg: 'bg-primary-50' },
          { label: 'جديدة', value: complaints.filter(c => c.status === 'جديدة').length, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'قيد المعالجة', value: complaints.filter(c => c.status === 'قيد المعالجة').length, icon: Eye, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'محلولة', value: complaints.filter(c => c.status === 'محلولة').length, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${s.bg}`}><s.icon size={20} className={s.color} /></div>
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
            <input type="text" placeholder="بحث في الشكاوى..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pr-9 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500" />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {(['all', 'جديدة', 'قيد المعالجة', 'محلولة'] as const).map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${statusFilter === s ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {s === 'all' ? 'الكل' : s}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.length === 0 && <div className="p-12 text-center text-gray-400">لا توجد شكاوى</div>}
          {filtered.map(c => (
            <div key={c.id} className="p-6 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={16} className="text-red-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-xs text-gray-400 font-mono">{c.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_COLORS[c.priority]}`}>{c.priority}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                    </div>
                    <p className="font-bold text-gray-900">{c.subject}</p>
                    <p className="text-sm text-gray-500 mt-1">{c.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span>العميل: <span className="text-gray-600 font-medium">{c.customerName}</span></span>
                      <span>الفني: <span className="text-gray-600 font-medium">{c.technicianName}</span></span>
                      <span>{new Date(c.date).toLocaleDateString('ar-EG')}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {c.status !== 'محلولة' && (
                    <button onClick={() => updateStatus(c.id, 'محلولة')}
                      className="flex items-center gap-1 text-xs text-green-600 border border-green-200 bg-green-50 rounded-lg px-2.5 py-1.5 hover:bg-green-100 transition-colors">
                      <CheckCircle2 size={13} /> حل
                    </button>
                  )}
                  {c.status === 'جديدة' && (
                    <button onClick={() => updateStatus(c.id, 'قيد المعالجة')}
                      className="flex items-center gap-1 text-xs text-blue-600 border border-blue-200 bg-blue-50 rounded-lg px-2.5 py-1.5 hover:bg-blue-100 transition-colors">
                      <Eye size={13} /> مراجعة
                    </button>
                  )}
                  <button onClick={() => updateStatus(c.id, 'مرفوضة')}
                    className="flex items-center gap-1 text-xs text-red-600 border border-red-200 bg-red-50 rounded-lg px-2.5 py-1.5 hover:bg-red-100 transition-colors">
                    <XCircle size={13} /> رفض
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
