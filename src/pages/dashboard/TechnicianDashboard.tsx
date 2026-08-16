import { Bell, CheckCircle2, Clock, DollarSign, Star, Calendar } from 'lucide-react';
import { mockRequests } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export default function TechnicianDashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'فني';

  const stats = [
    { label: 'طلبات جديدة', value: 2, icon: Bell, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'قيد التنفيذ', value: 1, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'مكتملة', value: 145, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'إجمالي الأرباح', value: '4,500', icon: DollarSign, color: 'text-primary-500', bg: 'bg-primary-50' },
  ];

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">مرحباً يا {firstName}! 👋</h1>
          <p className="text-gray-600">هنا ملخص شغلك على المنصة.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
          <Star className="text-yellow-400 fill-yellow-400" size={20} />
          <span className="font-bold text-gray-900">4.8</span>
          <span className="text-gray-500 text-sm">(145 تقييم)</span>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* New Requests */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">طلبات جديدة في منطقتك</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {mockRequests.filter(r => r.status === 'قيد الانتظار').map(req => (
                <div key={req.id} className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{req.title}</h3>
                      <p className="text-gray-600 text-sm">{req.description}</p>
                    </div>
                    <span className="bg-red-50 text-red-700 px-3 py-1 rounded-md text-xs font-bold shrink-0">
                      {req.urgency}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg text-sm text-gray-700">
                      <Calendar size={16} className="text-gray-400" />
                      {req.preferredDate} - {req.preferredTime}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-primary-600 text-white py-2.5 rounded-xl font-bold hover:bg-primary-700 transition-colors">
                      تقديم عرض
                    </button>
                    <button className="flex-1 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                      رفض
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">مواعيد اليوم</h3>
            <div className="space-y-4">
               {/* Demo upcoming job */}
               <div className="border-r-4 border-primary-600 bg-primary-50 p-4 rounded-l-xl">
                 <p className="font-bold text-gray-900 mb-1">صيانة تكييف (أحمد حسن)</p>
                 <p className="text-sm text-gray-600 mb-2">مدينة نصر، مكرم عبيد</p>
                 <p className="text-primary-600 font-bold text-sm">2:00 مساءً</p>
               </div>
            </div>
          </div>

          {/* Quick toggle */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900 mb-1">حالة التواجد</h3>
              <p className="text-sm text-gray-500">أنت متاح لاستقبال الطلبات</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>
        </div>

      </div>
    </div>
  );
}
