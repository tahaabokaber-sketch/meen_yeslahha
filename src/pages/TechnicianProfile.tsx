import { useParams, Link } from 'react-router-dom';
import { mockTechnicians, mockReviews } from '../data/mockData';
import { Star, MapPin, ShieldCheck, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

export default function TechnicianProfile() {
  const { id } = useParams();
  const tech = mockTechnicians.find(t => t.id === id);
  const reviews = mockReviews.filter(r => r.technicianId === id);

  if (!tech) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">الفني غير موجود</h2>
        <Link to="/technicians" className="text-primary-600 hover:underline">العودة لقائمة الفنيين</Link>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-6">
          <Link to="/technicians" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900">
            <ArrowRight size={16} />
            رجوع
          </Link>
        </div>

        {/* Header Section */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary-500 to-primary-600"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start mt-12">
            <img 
              src={tech.avatar} 
              alt={tech.name} 
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto md:mx-0"
            />
            
            <div className="flex-1 text-center md:text-right">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center md:justify-start gap-2 mb-2">
                    {tech.name}
                    {tech.isVerified && <ShieldCheck size={24} className="text-blue-500" />}
                  </h1>
                  <span className="bg-primary-50 text-primary-700 px-4 py-1.5 rounded-full text-sm font-bold inline-block">
                    {tech.specialty}
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <Link 
                    to={`/dashboard/requests/new?technician=${tech.id}`} 
                    className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-sm text-center"
                  >
                    اطلب هذا الفني
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-1.5">
                  <Star size={18} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-gray-900">{tech.rating}</span> ({reviews.length} تقييم)
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={18} className="text-green-500" />
                  <span className="font-bold text-gray-900">{tech.completedJobs}</span> خدمة مكتملة
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={18} className="text-gray-400" />
                  {tech.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={18} className="text-gray-400" />
                  خبرة {tech.experience} سنوات
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">نبذة عن الفني</h2>
              <p className="text-gray-600 leading-relaxed">
                {tech.bio}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">المهارات</h2>
              <div className="flex flex-wrap gap-2">
                {tech.skills?.map((skill, index) => (
                  <span key={index} className="bg-gray-50 text-gray-700 px-4 py-2 rounded-xl border border-gray-200 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">التقييمات</h2>
                <span className="text-primary-600 text-sm font-bold">عرض الكل</span>
              </div>
              
              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map(review => (
                    <div key={review.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-gray-900">{review.customerName}</p>
                          <p className="text-xs text-gray-400">{review.date}</p>
                        </div>
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} className={i < review.rating ? 'fill-yellow-400' : 'text-gray-200'} />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mt-2">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-4">لا توجد تقييمات حتى الآن.</p>
              )}
            </div>
            
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">معلومات إضافية</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between">
                  <span className="text-gray-500">سعر الزيارة يبدأ من</span>
                  <span className="font-bold text-gray-900">{tech.startingPrice} ج.م</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-500">الحالة</span>
                  <span className={`font-bold ${tech.availability ? 'text-green-600' : 'text-gray-400'}`}>
                    {tech.availability ? 'متاح الآن' : 'غير متاح'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2 flex items-center gap-2">
                <MapPin size={18} className="text-primary-600" />
                مناطق العمل
              </h3>
              <div className="flex flex-wrap gap-2">
                {tech.workingAreas.map((area, idx) => (
                  <span key={idx} className="bg-primary-50 text-primary-700 px-3 py-1 rounded-lg text-xs">
                    {area}
                  </span>
                ))}
              </div>
            </div>
            
          </div>
          
        </div>
      </div>
    </div>
  );
}
