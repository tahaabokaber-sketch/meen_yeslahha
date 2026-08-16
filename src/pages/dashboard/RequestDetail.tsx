import { useParams, Link } from 'react-router-dom';
import { mockRequests, mockTechnicians } from '../../data/mockData';
import { ArrowRight, MapPin, Calendar, Clock, MessageSquare, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { clsx } from 'clsx';

export default function RequestDetail() {
  const { id } = useParams();
  const request = mockRequests.find(r => r.id === id);
  const tech = mockTechnicians.find(t => t.id === request?.technicianId);

  if (!request) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">الطلب غير موجود</h2>
        <Link to="/dashboard/requests" className="text-primary-600 hover:underline">العودة للطلبات</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <Link to="/dashboard/requests" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900">
          <ArrowRight size={16} />
          رجوع للطلبات
        </Link>
        <span className={clsx(
          "text-sm px-3 py-1 rounded-md font-bold",
          request.status === 'مكتملة' ? 'bg-green-100 text-green-700' :
          request.status === 'قيد الانتظار' ? 'bg-yellow-100 text-yellow-700' :
          request.status === 'ملغاة' ? 'bg-red-100 text-red-700' :
          'bg-blue-100 text-blue-700'
        )}>
          {request.status}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
            <div className="mb-8 border-b border-gray-100 pb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{request.title}</h1>
              <p className="text-gray-500 text-sm">رقم الطلب: {request.id} • تم الإنشاء في {new Date(request.createdAt).toLocaleDateString('ar-EG')}</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <AlertCircle size={18} className="text-primary-600" />
                  وصف المشكلة
                </h3>
                <p className="text-gray-600 bg-gray-50 p-4 rounded-xl leading-relaxed">
                  {request.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <MapPin size={16} />
                    <span className="text-sm font-bold">الموقع</span>
                  </div>
                  <p className="text-gray-900 font-medium">{request.location.governorate}، {request.location.area}</p>
                  <p className="text-gray-500 text-sm">{request.location.details}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex items-center gap-2 text-gray-500 mb-1">
                    <Calendar size={16} />
                    <span className="text-sm font-bold">الموعد</span>
                  </div>
                  <p className="text-gray-900 font-medium">{request.preferredDate}</p>
                  <p className="text-gray-500 text-sm">{request.preferredTime}</p>
                </div>
              </div>
            </div>
          </div>

          {request.status === 'مكتملة' && (
            <div className="bg-green-50 rounded-3xl p-6 border border-green-100 flex items-start gap-4">
              <div className="bg-green-100 text-green-600 p-2 rounded-full shrink-0">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 className="font-bold text-green-900 mb-1">تم إنجاز المهمة بنجاح!</h3>
                <p className="text-green-800 text-sm mb-4">شكراً لاستخدامك مين يصلحها؟ يرجى تقييم الفني لمساعدتنا في تحسين الخدمة.</p>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition-colors text-sm">
                  تقييم الفني
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Technician Info */}
          {tech ? (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
              <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2 text-right">الفني المعين</h3>
              <img src={tech.avatar} alt={tech.name} className="w-20 h-20 rounded-full mx-auto mb-3 object-cover" />
              <h4 className="font-bold text-lg text-gray-900 mb-1">{tech.name}</h4>
              <p className="text-primary-600 text-sm font-medium mb-4">{tech.specialty}</p>
              
              <div className="flex gap-2">
                <Link to="/dashboard/messages" className="flex-1 bg-primary-50 text-primary-700 py-2.5 rounded-xl font-bold hover:bg-primary-100 transition-colors flex items-center justify-center gap-2">
                  <MessageSquare size={18} />
                  محادثة
                </Link>
              </div>
            </div>
          ) : (
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="text-gray-400" size={24} />
              </div>
              <h4 className="font-bold text-gray-900 mb-1">جاري البحث عن فني</h4>
              <p className="text-gray-500 text-sm">طلبك الآن معروض للفنيين في منطقتك، سيتم إشعارك فور قبول أحدهم.</p>
            </div>
          )}

          {/* Pricing */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">التكلفة</h3>
             {request.price ? (
               <div className="flex justify-between items-center text-xl">
                 <span className="text-gray-500">الإجمالي</span>
                 <span className="font-bold text-gray-900">{request.price} ج.م</span>
               </div>
             ) : (
               <p className="text-gray-500 text-sm text-center">لم يتم تحديد السعر النهائي بعد. سيقوم الفني بتحديد السعر بعد المعاينة.</p>
             )}
          </div>

          {/* Actions */}
          {request.status === 'قيد الانتظار' && (
            <button className="w-full flex items-center justify-center gap-2 text-red-600 bg-red-50 py-3 rounded-xl font-bold hover:bg-red-100 transition-colors">
              <XCircle size={18} />
              إلغاء الطلب
            </button>
          )}

        </div>

      </div>
    </div>
  );
}
