import { Link } from 'react-router-dom';
import { Search, Zap, Droplets, Wind, MonitorSmartphone, Hammer, PaintRoller, Home as HomeIcon, Sparkles } from 'lucide-react';
import { mockCategories } from '../data/mockData';

export default function Services() {
  const iconMap: Record<string, any> = {
    Zap, Droplets, Wind, MonitorSmartphone, Hammer, PaintRoller, Home: HomeIcon, Sparkles
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">الخدمات المتاحة</h1>
          <p className="text-gray-600 text-lg">اختار الخدمة اللي محتاجها وسيب الباقي علينا.</p>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-2xl shadow-sm mb-10 flex items-center gap-3 border border-gray-100">
          <Search className="text-gray-400" />
          <input 
            type="text" 
            placeholder="بتبحث عن خدمة إيه؟ (مثال: تصليح تكييف, سباكة...)" 
            className="w-full bg-transparent border-none focus:ring-0 outline-none text-gray-900"
          />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCategories.map((category) => {
            const Icon = iconMap[category.icon] || Zap;
            return (
              <div key={category.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{category.description}</p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                  <span className="text-sm text-gray-500 font-medium">{category.techniciansCount} فني متاح</span>
                  <Link 
                    to={`/services/${category.id}`}
                    className="text-primary-600 font-bold hover:text-primary-700"
                  >
                    اطلب الخدمة ←
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
