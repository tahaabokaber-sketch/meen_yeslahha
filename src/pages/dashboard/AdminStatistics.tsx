import { BarChart3, TrendingUp, Users, Wrench, Star, DollarSign, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const MONTHLY_DATA = [
  { month: 'يوليو', requests: 45, revenue: 12500, completed: 38 },
  { month: 'أغسطس', requests: 60, revenue: 16800, completed: 52 },
  { month: 'سبتمبر', requests: 55, revenue: 15200, completed: 48 },
  { month: 'أكتوبر', requests: 78, revenue: 22400, completed: 71 },
  { month: 'نوفمبر', requests: 92, revenue: 27600, completed: 84 },
  { month: 'ديسمبر', requests: 85, revenue: 24500, completed: 78 },
];

const TOP_SERVICES = [
  { name: 'كهرباء', count: 145, pct: 90 },
  { name: 'تكييف', count: 128, pct: 80 },
  { name: 'سباكة', count: 98, pct: 61 },
  { name: 'تنظيف', count: 87, pct: 54 },
  { name: 'أجهزة منزلية', count: 65, pct: 40 },
];

const maxRequests = Math.max(...MONTHLY_DATA.map(d => d.requests));

export default function AdminStatistics() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">الإحصائيات</h1>
        <p className="text-gray-500">تحليل شامل لأداء المنصة</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي المستخدمين', value: '1,240', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', change: '+12%' },
          { label: 'الفنيون النشطون', value: '380', icon: Wrench, color: 'text-indigo-600', bg: 'bg-indigo-50', change: '+8%' },
          { label: 'إجمالي الإيرادات', value: '119,000 ج', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50', change: '+23%' },
          { label: 'متوسط التقييم', value: '4.7', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50', change: '+0.2' },
        ].map((kpi, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center mb-3`}>
              <kpi.icon size={20} className={kpi.color} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
            <p className="text-xs text-green-600 font-medium mt-1">
              <TrendingUp size={11} className="inline ml-1" />{kpi.change} هذا الشهر
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 size={20} className="text-primary-600" />
            <h2 className="font-bold text-gray-900">الطلبات الشهرية (2023)</h2>
          </div>
          <div className="flex items-end gap-3 h-48">
            {MONTHLY_DATA.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs text-gray-500 font-medium">{d.requests}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.requests / maxRequests) * 100}%` }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: 'easeOut' }}
                  className="w-full bg-primary-500 rounded-t-lg min-h-[4px]"
                  style={{ height: `${(d.requests / maxRequests) * 100}%` }}
                />
                <span className="text-xs text-gray-400">{d.month.slice(0,3)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Services */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-bold text-gray-900 mb-6">أكثر الخدمات طلباً</h2>
          <div className="space-y-4">
            {TOP_SERVICES.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-800">{s.name}</span>
                  <span className="text-gray-500">{s.count}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.pct}%` }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.7, ease: 'easeOut' }}
                    className="h-full bg-primary-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-bold text-gray-900 mb-6">توزيع حالات الطلبات</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'مكتملة', value: 84, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', bar: 'bg-green-500' },
            { label: 'جاري التنفيذ', value: 23, icon: Wrench, color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-500' },
            { label: 'قيد الانتظار', value: 31, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-50', bar: 'bg-yellow-400' },
            { label: 'ملغاة', value: 8, icon: Star, color: 'text-red-600', bg: 'bg-red-50', bar: 'bg-red-400' },
          ].map((s, i) => (
            <div key={i} className={`${s.bg} rounded-2xl p-5 text-center`}>
              <s.icon size={24} className={`${s.color} mx-auto mb-2`} />
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-gray-600 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
