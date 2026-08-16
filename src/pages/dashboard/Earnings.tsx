import { DollarSign, TrendingUp, TrendingDown, Wallet, Calendar } from 'lucide-react';

export default function Earnings() {
  const transactions = [
    { id: 1, title: 'صيانة تكييف مركزي', date: '2023-11-15', amount: 450, status: 'مكتمل' },
    { id: 2, title: 'شحن فريون', date: '2023-11-12', amount: 300, status: 'مكتمل' },
    { id: 3, title: 'تأسيس مواسير تكييف', date: '2023-11-10', amount: 1200, status: 'مكتمل' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">الأرباح</h1>
        <p className="text-gray-600">تابع أرباحك وتفاصيل دخلك المادي.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-primary-600 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Wallet size={24} />
            </div>
            <span className="font-medium text-primary-100">الرصيد المتاح</span>
          </div>
          <h2 className="text-3xl font-bold mb-2">4,500 <span className="text-xl font-normal text-primary-200">ج.م</span></h2>
          <button className="w-full bg-white text-primary-600 font-bold py-2 rounded-lg mt-4 shadow-sm hover:bg-gray-50 transition-colors">
            سحب الرصيد
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-50 text-green-600 p-2 rounded-xl">
              <DollarSign size={24} />
            </div>
            <span className="flex items-center gap-1 text-green-600 text-sm font-bold">
              <TrendingUp size={16} />
              +15%
            </span>
          </div>
          <p className="text-gray-500 text-sm mb-1">أرباح هذا الشهر</p>
          <h3 className="text-2xl font-bold text-gray-900">1,250 <span className="text-sm font-normal text-gray-500">ج.م</span></h3>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-50 text-blue-600 p-2 rounded-xl">
              <Calendar size={24} />
            </div>
            <span className="flex items-center gap-1 text-red-600 text-sm font-bold">
              <TrendingDown size={16} />
              -2%
            </span>
          </div>
          <p className="text-gray-500 text-sm mb-1">أرباح هذا الأسبوع</p>
          <h3 className="text-2xl font-bold text-gray-900">450 <span className="text-sm font-normal text-gray-500">ج.م</span></h3>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-amber-50 text-amber-600 p-2 rounded-xl">
              <DollarSign size={24} />
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-1">متوسط قيمة الطلب</p>
          <h3 className="text-2xl font-bold text-gray-900">250 <span className="text-sm font-normal text-gray-500">ج.م</span></h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Chart Area (Mock) */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
            <h3 className="font-bold text-gray-900 mb-6">تحليل الأرباح (آخر 6 أشهر)</h3>
            <div className="h-64 flex items-end justify-between gap-2">
              {/* Fake bars for demo */}
              {[30, 45, 25, 60, 80, 50].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="w-full bg-gray-100 rounded-t-lg relative flex items-end justify-center h-full">
                    <div 
                      className="w-full bg-primary-500 rounded-t-lg group-hover:bg-primary-600 transition-colors" 
                      style={{ height: `${h}%` }}
                    ></div>
                    {/* Tooltip mock */}
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-gray-900 text-white text-xs px-2 py-1 rounded transition-opacity">
                      {h * 10} ج.م
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">شهر {i + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-gray-400 mt-6">(بيانات توضيحية)</p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full">
            <h3 className="font-bold text-gray-900 mb-6">آخر المعاملات</h3>
            <div className="space-y-4">
              {transactions.map(t => (
                <div key={t.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-gray-100">
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">{t.title}</p>
                    <p className="text-xs text-gray-500">{t.date}</p>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-green-600 mb-1">+{t.amount} ج.م</p>
                    <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-bold">{t.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full text-center text-primary-600 font-bold text-sm mt-6 hover:text-primary-700 transition-colors">
              عرض كل المعاملات
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
