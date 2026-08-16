import { useParams, Link } from 'react-router-dom';
import { mockCategories, mockTechnicians } from '../data/mockData';
import { Star, Wallet, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ServiceDetail() {
  const { id } = useParams();
  const category = mockCategories.find(c => c.id === id);
  
  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">الخدمة غير موجودة</h2>
        <Link to="/services" className="text-primary-600 hover:underline">العودة للخدمات</Link>
      </div>
    );
  }

  const relatedTechs = mockTechnicians.filter(t => t.specialty === category.name);

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/services" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900">
            <ArrowRight size={16} />
            رجوع للخدمات
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">خدمات {category.name}</h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {category.description}. بنوفرلك أمهر الفنيين لحل جميع مشاكلك بسرعة وكفاءة عالية.
              </p>

              <h2 className="text-xl font-bold text-gray-900 mb-4">الخدمات الشائعة</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {['تأسيس كامل', 'صيانة دورية', 'كشف أعطال', 'تركيب أجهزة'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <CheckCircle2 className="text-green-500" size={20} />
                    <span className="font-medium text-gray-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="bg-primary-50 rounded-2xl p-6 border border-primary-100">
                <h3 className="font-bold text-primary-900 mb-2">متوسط الأسعار</h3>
                <p className="text-primary-800 text-sm mb-0">
                  تختلف الأسعار حسب نوع العطل وتفاصيل الطلب. الأسعار المعروضة هي أسعار مبدئية وتحدد بدقة بعد معاينة الفني.
                  <br />
                  <span className="font-bold mt-2 block">يبدأ من: 150 ج.م</span>
                </p>
              </div>
            </div>

            {/* Available Technicians */}
            <div>
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-bold text-gray-900">فنيون متاحون ({relatedTechs.length})</h2>
                <Link to={`/technicians?specialty=${category.name}`} className="text-primary-600 font-medium hover:text-primary-700">
                  عرض الكل
                </Link>
              </div>
              
              <div className="space-y-4">
                {relatedTechs.map(tech => (
                  <div key={tech.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 items-center">
                    <img src={tech.avatar} alt={tech.name} className="w-20 h-20 rounded-full object-cover" />
                    <div className="flex-1 text-center sm:text-right">
                      <h3 className="font-bold text-lg text-gray-900 flex items-center justify-center sm:justify-start gap-1 mb-1">
                        {tech.name}
                        {tech.isVerified && <ShieldCheck size={16} className="text-blue-500" />}
                      </h3>
                      <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1"><Star size={16} className="text-yellow-400 fill-yellow-400" /> {tech.rating}</span>
                        <span className="flex items-center gap-1"><Wallet size={16} /> من {tech.startingPrice} ج.م</span>
                      </div>
                      <p className="text-sm text-gray-500">{tech.location}</p>
                    </div>
                    <div className="flex flex-col gap-2 w-full sm:w-auto">
                      <Link to={`/technicians/${tech.id}`} className="px-6 py-2 rounded-xl border border-gray-200 text-gray-700 text-center hover:bg-gray-50 font-medium transition-colors">
                        عرض الملف
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="font-bold text-xl text-gray-900 mb-4">محتاج {category.name}؟</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                اكتب تفاصيل مشكلتك، وهنوصلك بأفضل الفنيين المتاحين في منطقتك عشان تختار الأنسب ليك.
              </p>
              <Link to="/dashboard/requests/new" className="w-full block text-center bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-sm mb-4">
                اطلب الخدمة الآن
              </Link>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  أسعار تنافسية
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  فنيون موثوقون
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" />
                  دعم فني مستمر
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
