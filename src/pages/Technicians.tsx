import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockTechnicians, mockCategories } from '../data/mockData';
import { Search, Star, Wallet, ShieldCheck, MapPin, Filter } from 'lucide-react';

export default function Technicians() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const filteredTechs = mockTechnicians.filter(tech => {
    const matchesSearch = tech.name.includes(searchTerm) || tech.specialty.includes(searchTerm);
    const matchesSpecialty = selectedSpecialty ? tech.specialty === selectedSpecialty : true;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">ابحث عن فني</h1>
          <p className="text-lg text-gray-600">اختار الفني الأنسب ليك من بين أفضل الفنيين المعتمدين.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-2 font-bold text-lg text-gray-900 mb-6 pb-4 border-b border-gray-100">
                <Filter size={20} />
                تصفية النتائج
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">التخصص</label>
                  <select 
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                  >
                    <option value="">كل التخصصات</option>
                    {mockCategories.map(cat => (
                      <option key={cat.id} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">الترتيب حسب</label>
                  <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                    <option>الأعلى تقييماً</option>
                    <option>الأكثر خبرة</option>
                    <option>السعر: من الأقل للأعلى</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500" />
                    <span className="text-gray-700">متاح الآن</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Search Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm mb-8 flex items-center gap-3 border border-gray-100">
              <Search className="text-gray-400" />
              <input 
                type="text" 
                placeholder="ابحث بالاسم أو التخصص..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 outline-none text-gray-900"
              />
            </div>

            {/* Technicians List */}
            <div className="space-y-4">
              {filteredTechs.map(tech => (
                <div key={tech.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center hover:shadow-md transition-shadow">
                  <img src={tech.avatar} alt={tech.name} className="w-24 h-24 rounded-full object-cover border-4 border-gray-50" />
                  
                  <div className="flex-1 text-center md:text-right">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                      <h3 className="font-bold text-xl text-gray-900 flex items-center justify-center md:justify-start gap-1">
                        {tech.name}
                        {tech.isVerified && <ShieldCheck size={18} className="text-blue-500" />}
                      </h3>
                      <span className="text-primary-600 font-medium text-sm mt-1 md:mt-0 bg-primary-50 px-3 py-1 rounded-full inline-block w-fit mx-auto md:mx-0">
                        {tech.specialty}
                      </span>
                    </div>
                    
                    <p className="text-gray-500 text-sm mb-4 max-w-lg line-clamp-2">{tech.bio}</p>
                    
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1"><Star size={16} className="text-yellow-400 fill-yellow-400" /> {tech.rating} ({tech.completedJobs} خدمة)</span>
                      <span className="flex items-center gap-1"><Wallet size={16} className="text-gray-400" /> من {tech.startingPrice} ج.م</span>
                      <span className="flex items-center gap-1"><MapPin size={16} className="text-gray-400" /> {tech.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 w-full md:w-auto md:min-w-[140px] border-t md:border-t-0 md:border-r border-gray-100 pt-4 md:pt-0 md:pr-6">
                    <div className="text-center md:text-right mb-2">
                      <span className={`text-xs font-bold px-2 py-1 rounded-md ${tech.availability ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {tech.availability ? 'متاح الآن' : 'غير متاح'}
                      </span>
                    </div>
                    <Link to={`/technicians/${tech.id}`} className="w-full block text-center px-4 py-2.5 rounded-xl bg-white border border-primary-600 text-primary-600 font-medium hover:bg-primary-50 transition-colors">
                      عرض الملف
                    </Link>
                    <Link to={`/dashboard/requests/new?technician=${tech.id}`} className="w-full block text-center px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 transition-colors shadow-sm">
                      اطلب الفني
                    </Link>
                  </div>
                </div>
              ))}

              {filteredTechs.length === 0 && (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                  <p className="text-xl text-gray-500 font-bold mb-2">لا يوجد نتائج</p>
                  <p className="text-gray-400">حاول البحث بكلمات مختلفة أو تغيير إعدادات التصفية.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
