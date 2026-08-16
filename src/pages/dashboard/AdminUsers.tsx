import { Search, Filter, MoreVertical } from 'lucide-react';
import { mockTechnicians } from '../../data/mockData';

export default function AdminUsers() {
  return (
    <div>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">إدارة المستخدمين</h1>
          <p className="text-gray-600">إدارة حسابات العملاء والفنيين.</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 flex gap-4 border border-gray-100">
        <div className="flex-1 relative">
          <input 
            type="text" 
            placeholder="ابحث بالاسم أو البريد أو التليفون..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-2.5 outline-none focus:border-primary-500"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
        <button className="bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-gray-100">
          <Filter size={18} />
          تصفية
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="py-4 px-6 font-bold text-gray-700">المستخدم</th>
                <th className="py-4 px-6 font-bold text-gray-700">النوع</th>
                <th className="py-4 px-6 font-bold text-gray-700">تاريخ التسجيل</th>
                <th className="py-4 px-6 font-bold text-gray-700">الحالة</th>
                <th className="py-4 px-6 font-bold text-gray-700">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockTechnicians.map(tech => (
                <tr key={tech.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={tech.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="font-bold text-gray-900">{tech.name}</p>
                        <p className="text-sm text-gray-500">{tech.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">فني ({tech.specialty})</td>
                  <td className="py-4 px-6 text-gray-600">2023-10-15</td>
                  <td className="py-4 px-6">
                    <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-md text-xs font-bold">نشط</span>
                  </td>
                  <td className="py-4 px-6">
                    <button className="text-gray-400 hover:text-gray-900">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
