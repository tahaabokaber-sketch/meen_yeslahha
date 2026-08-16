import { useState } from 'react';
import { Layers, Search, Plus, Edit2, Trash2, Wrench } from 'lucide-react';
import { mockCategories } from '../../data/mockData';
import { motion } from 'framer-motion';

const ICON_MAP: Record<string, string> = {
  'Zap': '⚡', 'Droplets': '💧', 'Wind': '❄️', 'MonitorSmartphone': '📱',
  'Hammer': '🔨', 'PaintRoller': '🎨', 'Home': '🏠', 'Sparkles': '✨',
};

export default function AdminServices() {
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState(mockCategories);

  const filtered = categories.filter(c => c.name.includes(search) || c.description.includes(search));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">إدارة الخدمات</h1>
          <p className="text-gray-500">إضافة وتعديل فئات الخدمات المتاحة</p>
        </div>
        <button className="flex items-center gap-2 bg-primary-600 text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-primary-700 transition-colors">
          <Plus size={16} /> إضافة خدمة
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">إجمالي الفئات</p>
          <p className="text-3xl font-bold text-primary-600">{categories.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">إجمالي الفنيين</p>
          <p className="text-3xl font-bold text-indigo-600">{categories.reduce((s, c) => s + c.techniciansCount, 0)}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">أعلى فئة (فنيين)</p>
          <p className="text-lg font-bold text-gray-900">{categories.sort((a,b) => b.techniciansCount - a.techniciansCount)[0]?.name}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">أقل فئة (فنيين)</p>
          <p className="text-lg font-bold text-gray-900">{[...categories].sort((a,b) => a.techniciansCount - b.techniciansCount)[0]?.name}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="بحث في الخدمات..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pr-9 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
          {filtered.map(cat => (
            <motion.div key={cat.id} layout className="border border-gray-100 rounded-2xl p-5 flex items-center gap-4 hover:border-primary-200 hover:bg-primary-50/30 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-2xl flex-shrink-0">
                {ICON_MAP[cat.icon] || '🔧'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900">{cat.name}</p>
                <p className="text-xs text-gray-500 truncate">{cat.description}</p>
                <p className="text-xs text-primary-600 font-medium mt-1">{cat.techniciansCount} فني</p>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit2 size={15} />
                </button>
                <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
