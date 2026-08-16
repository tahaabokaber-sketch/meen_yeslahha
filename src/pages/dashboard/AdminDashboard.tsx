import { Users, Wrench, ClipboardList, AlertTriangle } from 'lucide-react';
import { mockRequests, mockTechnicians } from '../../data/mockData';

export default function AdminDashboard() {
  const stats = [
    { label: 'إجمالي العملاء', value: '1,250', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'إجمالي الفنيين', value: mockTechnicians.length.toString(), icon: Wrench, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'الطلبات', value: mockRequests.length.toString(), icon: ClipboardList, color: 'text-primary-500', bg: 'bg-primary-50' },
    { label: 'الشكاوى المفتوحة', value: '3', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50' },
  ];

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">لوحة تحكم الإدارة</h1>
          <p className="text-gray-600">نظرة عامة على أداء المنصة.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
             <h3 className="font-bold text-gray-900">أحدث الطلبات</h3>
             <button className="text-primary-600 text-sm font-bold">عرض الكل</button>
          </div>
          <div className="space-y-4">
            {mockRequests.slice(0,4).map(req => (
              <div key={req.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                    <ClipboardList size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{req.title}</p>
                    <p className="text-xs text-gray-500">{new Date(req.createdAt).toLocaleDateString('ar-EG')}</p>
                  </div>
                </div>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded font-bold">
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
             <h3 className="font-bold text-gray-900">طلبات توثيق الفنيين</h3>
             <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-full text-xs font-bold">2 جديد</span>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?u=a4" alt="كريم مصطفى" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-gray-900 text-sm">كريم مصطفى</p>
                    <p className="text-xs text-gray-500">أجهزة منزلية</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">مراجعة</button>
                </div>
              </div>
          </div>
        </div>

      </div>
    </div>
  );
}
