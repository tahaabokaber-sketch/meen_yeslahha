import { useState } from 'react';
import { mockRequests } from '../../data/mockData';
import { MapPin, Calendar, Phone, Map } from 'lucide-react';
import { clsx } from 'clsx';

export default function TechnicianJobs() {
  const [activeTab, setActiveTab] = useState('جاري التنفيذ');

  const tabs = ['الجديدة', 'المقبولة', 'جاري التنفيذ', 'المكتملة', 'الملغاة'];

  // Mock filtering (in real app, we filter by tech ID too)
  const filteredJobs = mockRequests.filter(r => {
    if (activeTab === 'الجديدة') return r.status === 'قيد الانتظار';
    return r.status === activeTab;
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">طلباتي</h1>
        <p className="text-gray-600">إدارة ومتابعة طلبات العمل الخاصة بك.</p>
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

      <div className="grid grid-cols-1 gap-6">
        {filteredJobs.map(job => (
          <div key={job.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-xl font-bold text-gray-900">{job.title}</h2>
                  <span className={clsx(
                    "text-xs px-2.5 py-1 rounded-md font-bold",
                    job.status === 'مكتملة' ? 'bg-green-100 text-green-700' :
                    job.status === 'قيد الانتظار' ? 'bg-yellow-100 text-yellow-700' :
                    job.status === 'ملغاة' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  )}>
                    {job.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">رقم الطلب: {job.id}</p>
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-500 mb-1">العميل</p>
                <p className="font-bold text-gray-900">طارق إبراهيم</p>
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-700 mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">{job.description}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary-500 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-bold text-gray-900 mb-1">{job.location.city}، {job.location.area}</p>
                    <p className="text-xs text-gray-500">{job.location.details}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="text-primary-500 shrink-0 mt-0.5" size={20} />
                  <div>
                    <p className="text-sm font-bold text-gray-900 mb-1">{job.preferredDate}</p>
                    <p className="text-xs text-gray-500">{job.preferredTime}</p>
                  </div>
                </div>
                {job.price && (
                  <div className="flex items-start gap-3">
                    <div className="bg-primary-50 text-primary-600 font-bold px-4 py-2 rounded-xl text-lg w-full text-center">
                      {job.price} ج.م
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
                {activeTab === 'جاري التنفيذ' && (
                  <button className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition-colors shadow-sm text-center">
                    إنهاء الخدمة
                  </button>
                )}
                {activeTab === 'الجديدة' && (
                  <>
                    <button className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-sm text-center">
                      تقديم عرض
                    </button>
                    <button className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors text-center">
                      رفض
                    </button>
                  </>
                )}
                {(activeTab === 'جاري التنفيذ' || activeTab === 'المقبولة') && (
                  <button className="flex-1 bg-white border border-primary-600 text-primary-600 py-3 rounded-xl font-bold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2">
                    <Phone size={18} />
                    اتصال بالعميل
                  </button>
                )}
                <button className="flex-1 bg-white border border-gray-200 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Map size={18} />
                  عرض على الخريطة
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredJobs.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
            <p className="text-xl text-gray-900 font-bold mb-2">لا توجد طلبات هنا</p>
            <p className="text-gray-500">جرب تغيير التصنيف لعرض الطلبات الأخرى.</p>
          </div>
        )}
      </div>
    </div>
  );
}
