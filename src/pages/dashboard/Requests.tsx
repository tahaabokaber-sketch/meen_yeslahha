import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockRequests } from '../../data/mockData';
import { MapPin, Calendar, Clock, ClipboardList } from 'lucide-react';
import { clsx } from 'clsx';

export default function Requests() {
  const [activeTab, setActiveTab] = useState('الكل');

  const tabs = ['الكل', 'قيد الانتظار', 'تم القبول', 'جاري التنفيذ', 'مكتملة', 'ملغاة'];

  const filteredRequests = activeTab === 'الكل' 
    ? mockRequests 
    : mockRequests.filter(r => r.status === activeTab);

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">طلباتي</h1>
          <p className="text-gray-600">تابع حالة طلباتك وتواصل مع الفنيين.</p>
        </div>
        <Link to="/dashboard/requests/new" className="hidden sm:block bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-sm">
          طلب جديد
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 pb-2">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              "px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors",
              activeTab === tab
                ? "bg-primary-600 text-white shadow-sm"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-4">
        {filteredRequests.map(req => (
          <div key={req.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center hover:border-primary-100 transition-colors">
            
            <div className="flex-1 space-y-4 w-full">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-1">{req.title}</h2>
                  <p className="text-sm text-gray-500">رقم الطلب: {req.id}</p>
                </div>
                <span className={clsx(
                  "text-xs px-3 py-1 rounded-md font-bold shrink-0",
                  req.status === 'مكتملة' ? 'bg-green-100 text-green-700' :
                  req.status === 'قيد الانتظار' ? 'bg-yellow-100 text-yellow-700' :
                  req.status === 'ملغاة' ? 'bg-red-100 text-red-700' :
                  'bg-blue-100 text-blue-700'
                )}>
                  {req.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1.5"><MapPin size={16} className="text-gray-400" /> {req.location.city}، {req.location.area}</span>
                <span className="flex items-center gap-1.5"><Calendar size={16} className="text-gray-400" /> {req.preferredDate}</span>
                <span className="flex items-center gap-1.5"><Clock size={16} className="text-gray-400" /> {req.preferredTime}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto border-t lg:border-t-0 lg:border-r border-gray-100 pt-4 lg:pt-0 lg:pr-6 shrink-0">
              {req.price && (
                <div className="text-center sm:text-right px-4 mb-2 sm:mb-0">
                  <p className="text-xs text-gray-500 mb-1">السعر المتفق عليه</p>
                  <p className="font-bold text-gray-900">{req.price} ج.م</p>
                </div>
              )}
              <Link 
                to={`/dashboard/requests/${req.id}`} 
                className="w-full sm:w-auto px-6 py-2.5 bg-primary-50 text-primary-700 border border-primary-100 rounded-xl font-bold hover:bg-primary-100 transition-colors text-center flex items-center justify-center"
              >
                عرض التفاصيل
              </Link>
            </div>

          </div>
        ))}

        {filteredRequests.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <ClipboardList className="text-gray-400" size={32} />
            </div>
            <p className="text-xl text-gray-900 font-bold mb-2">لسه معندكش طلبات هنا.</p>
            <p className="text-gray-500 mb-6">تقدر تنشئ طلب جديد من خلال الزرار تحت.</p>
            <Link to="/dashboard/requests/new" className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 inline-block">
              اطلب فني الآن
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
