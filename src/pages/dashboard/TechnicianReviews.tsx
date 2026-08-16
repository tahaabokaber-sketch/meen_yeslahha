import { useState } from 'react';
import { Star, ThumbsUp, MessageSquare, Filter } from 'lucide-react';
import { mockReviews, mockTechnicians } from '../../data/mockData';
import { motion } from 'framer-motion';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <Star key={s} size={14} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
      ))}
    </div>
  );
}

const ALL_REVIEWS = [
  { id: 'rev1', technicianId: 't1', rating: 5, comment: 'شغل ممتاز ومحترم جداً، جه في الميعاد وحل المشكلة بسرعة.', date: '2023-11-20', customerName: 'طارق إبراهيم' },
  { id: 'rev2', technicianId: 't1', rating: 4, comment: 'شغل كويس ومحترم، بس اتأخر شوية.', date: '2023-11-18', customerName: 'سامي حسن' },
  { id: 'rev3', technicianId: 't1', rating: 5, comment: 'ممتاز جداً، حل المشكلة من أول مرة وبسعر معقول.', date: '2023-11-15', customerName: 'نرمين فؤاد' },
  { id: 'rev4', technicianId: 't1', rating: 5, comment: 'دقة في المواعيد واحترافية عالية.', date: '2023-11-10', customerName: 'خالد محمود' },
];

export default function TechnicianReviews() {
  const [filter, setFilter] = useState<number | 'all'>('all');
  const filtered = filter === 'all' ? ALL_REVIEWS : ALL_REVIEWS.filter(r => r.rating === filter);
  const avgRating = (ALL_REVIEWS.reduce((s, r) => s + r.rating, 0) / ALL_REVIEWS.length).toFixed(1);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">التقييمات</h1>
        <p className="text-gray-500">آراء العملاء في خدماتك</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
          <p className="text-6xl font-extrabold text-gray-900">{avgRating}</p>
          <StarRating rating={Math.round(Number(avgRating))} />
          <p className="text-sm text-gray-500 mt-2">{ALL_REVIEWS.length} تقييمات</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:col-span-2 space-y-3">
          {[5,4,3,2,1].map(s => {
            const count = ALL_REVIEWS.filter(r => r.rating === s).length;
            const pct = ALL_REVIEWS.length > 0 ? (count / ALL_REVIEWS.length) * 100 : 0;
            return (
              <div key={s} className="flex items-center gap-3">
                <span className="text-sm text-gray-500 w-4">{s}</span>
                <Star size={13} className="text-amber-400 fill-amber-400" />
                <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-sm text-gray-500 w-4">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Filter size={16} className="text-gray-400" />
        {(['all', 5, 4, 3] as const).map(f => (
          <button key={String(f)} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {f === 'all' ? 'الكل' : `${f} نجوم`}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center text-gray-400">
            <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
            <p>لا توجد تقييمات بهذا الفلتر</p>
          </div>
        )}
        {filtered.map(rev => (
          <motion.div key={rev.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(rev.customerName)}&background=random&color=fff`}
                  alt={rev.customerName} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-bold text-gray-900">{rev.customerName}</p>
                  <p className="text-xs text-gray-400">{new Date(rev.date).toLocaleDateString('ar-EG')}</p>
                </div>
              </div>
              <StarRating rating={rev.rating} />
            </div>
            <p className="mt-4 text-gray-700 text-sm leading-relaxed">{rev.comment}</p>
            <div className="mt-4 pt-4 border-t border-gray-50">
              <button className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary-600 transition-colors">
                <ThumbsUp size={13} /> مفيد
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
