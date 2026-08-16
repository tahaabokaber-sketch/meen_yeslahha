import { useState } from 'react';
import { Star, Search, Eye, ThumbsUp, Flag } from 'lucide-react';
import { mockTechnicians } from '../../data/mockData';
import { motion } from 'framer-motion';

const ALL_REVIEWS = [
  { id: 'rev1', customerName: 'طارق إبراهيم', technicianName: 'أحمد محمود', rating: 5, comment: 'شغل ممتاز ومحترم جداً، جه في الميعاد وحل المشكلة بسرعة.', date: '2023-11-20', approved: true },
  { id: 'rev2', customerName: 'سامي حسن', technicianName: 'محمد سعيد', rating: 4, comment: 'شغل كويس ومحترم، بس اتأخر شوية.', date: '2023-11-18', approved: true },
  { id: 'rev3', customerName: 'نرمين فؤاد', technicianName: 'محمود عبدالسلام', rating: 2, comment: 'مش تمام، لم يحل المشكلة بالكامل.', date: '2023-11-15', approved: false },
  { id: 'rev4', customerName: 'خالد محمود', technicianName: 'كريم مصطفى', rating: 5, comment: 'دقة في المواعيد واحترافية عالية.', date: '2023-11-10', approved: true },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(s => <Star key={s} size={13} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />)}
    </div>
  );
}

export default function AdminReviews() {
  const [search, setSearch] = useState('');
  const [reviews, setReviews] = useState(ALL_REVIEWS);
  const [filter, setFilter] = useState<'all' | 'approved' | 'pending'>('all');

  const filtered = reviews.filter(r => {
    const matchSearch = r.customerName.includes(search) || r.technicianName.includes(search) || r.comment.includes(search);
    const matchFilter = filter === 'all' || (filter === 'approved' ? r.approved : !r.approved);
    return matchSearch && matchFilter;
  });

  const avgRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">التقييمات</h1>
        <p className="text-gray-500">مراجعة والإشراف على تقييمات العملاء</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي التقييمات', value: reviews.length, color: 'text-primary-600', bg: 'bg-primary-50' },
          { label: 'معتمدة', value: reviews.filter(r => r.approved).length, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'قيد المراجعة', value: reviews.filter(r => !r.approved).length, color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'متوسط التقييم', value: avgRating, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="بحث في التقييمات..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pr-9 border border-gray-200 rounded-xl py-2.5 px-4 text-sm outline-none focus:border-primary-500" />
          </div>
          <div className="flex gap-2">
            {([['all','الكل'],['approved','معتمدة'],['pending','قيد المراجعة']] as const).map(([v,l]) => (
              <button key={v} onClick={() => setFilter(v)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filter === v ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.length === 0 && <div className="p-12 text-center text-gray-400">لا توجد تقييمات</div>}
          {filtered.map(rev => (
            <div key={rev.id} className="p-6 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(rev.customerName)}&background=random&color=fff`}
                    alt={rev.customerName} className="w-10 h-10 rounded-full flex-shrink-0" />
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <StarRow rating={rev.rating} />
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${rev.approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {rev.approved ? 'معتمد' : 'قيد المراجعة'}
                      </span>
                    </div>
                    <p className="font-bold text-gray-900 text-sm">{rev.customerName} <span className="font-normal text-gray-400">←</span> <span className="text-primary-600">{rev.technicianName}</span></p>
                    <p className="text-sm text-gray-600 mt-1">{rev.comment}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(rev.date).toLocaleDateString('ar-EG')}</p>
                  </div>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {!rev.approved && (
                    <button onClick={() => setReviews(prev => prev.map(r => r.id === rev.id ? {...r, approved: true} : r))}
                      className="flex items-center gap-1 text-xs text-green-600 border border-green-200 bg-green-50 rounded-lg px-2.5 py-1.5 hover:bg-green-100 transition-colors">
                      <ThumbsUp size={13} /> اعتماد
                    </button>
                  )}
                  <button onClick={() => setReviews(prev => prev.filter(r => r.id !== rev.id))}
                    className="flex items-center gap-1 text-xs text-red-600 border border-red-200 bg-red-50 rounded-lg px-2.5 py-1.5 hover:bg-red-100 transition-colors">
                    <Flag size={13} /> حذف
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
