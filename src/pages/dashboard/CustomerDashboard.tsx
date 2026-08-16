import { Link } from 'react-router-dom';
import { ClipboardList, Clock, CheckCircle2, XCircle, ChevronLeft } from 'lucide-react';
import { mockRequests } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'عميل';

  const stats = [
    { label: 'الطلبات الحالية', value: 1, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'الطلبات المكتملة', value: 5, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'الطلبات الملغاة', value: 0, icon: XCircle, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'إجمالي الطلبات', value: 6, icon: ClipboardList, color: 'text-primary-500', bg: 'bg-primary-50' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">مرحباً يا {firstName}! 👋</h1>
        <p className="text-gray-600">إليك ملخص نشاطك على المنصة.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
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
        
        {/* Recent Requests */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">أحدث الطلبات</h2>
              <Link to="/dashboard/requests" className="text-primary-600 font-medium text-sm hover:text-primary-700 flex items-center gap-1">
                عرض الكل
                <ChevronLeft size={16} />
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {mockRequests.map(req => (
                <div key={req.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-gray-50 transition-colors">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{req.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">تاريخ الطلب: {new Date(req.createdAt).toLocaleDateString('ar-EG')}</p>
                    <span className={`text-xs px-2.5 py-1 rounded-md font-bold ${
                      req.status === 'مكتملة' ? 'bg-green-100 text-green-700' :
                      req.status === 'قيد الانتظار' ? 'bg-yellow-100 text-yellow-700' :
                      req.status === 'ملغاة' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <Link 
                    to={`/dashboard/requests/${req.id}`} 
                    className="w-full sm:w-auto px-4 py-2 border border-gray-200 rounded-xl text-gray-700 text-sm font-medium hover:bg-white text-center"
                  >
                    التفاصيل
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-primary-600 rounded-2xl p-6 text-white text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <h3 className="text-xl font-bold mb-2 relative z-10">محتاج مساعدة جديدة؟</h3>
            <p className="text-primary-100 text-sm mb-6 relative z-10">اطلب فني دلوقتي لحل أي مشكلة في بيتك.</p>
            <Link to="/dashboard/requests/new" className="block bg-white text-primary-600 py-3 rounded-xl font-bold shadow-sm relative z-10 hover:bg-gray-50 transition-colors">
              إنشاء طلب جديد
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">تحديثات</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                <div>
                  <p className="text-sm font-bold text-gray-900">تم قبول طلبك</p>
                  <p className="text-xs text-gray-500">الفني أحمد محمود في الطريق إليك.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gray-300 mt-2"></div>
                <div>
                  <p className="text-sm font-bold text-gray-900">تذكير بالموعد</p>
                  <p className="text-xs text-gray-500">موعد الصيانة غداً الساعة 2:00 م.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
