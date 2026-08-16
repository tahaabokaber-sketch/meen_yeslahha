import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Wrench, Upload, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { mockCategories } from '../../data/mockData';

export default function CreateRequest() {
  const [searchParams] = useSearchParams();
  const preSelectedTech = searchParams.get('technician');
  
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Submit form
      navigate('/dashboard/requests');
    }
  };

  const stepTitles = ['تفاصيل المشكلة', 'الموقع', 'الموعد', 'مراجعة'];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">إنشاء طلب جديد</h1>
        <p className="text-gray-600">اكمل الخطوات التالية لطلب الخدمة.</p>
      </div>

      {/* Progress */}
      <div className="mb-10 relative">
        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-100">
          <div style={{ width: `${(step / 4) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-600 transition-all duration-500"></div>
        </div>
        <div className="flex justify-between text-xs font-medium text-gray-500 px-1">
          {stepTitles.map((title, idx) => (
            <span key={idx} className={step >= idx + 1 ? 'text-primary-600 font-bold' : ''}>{title}</span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <form onSubmit={handleSubmit}>
          
          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="bg-primary-50 text-primary-600 p-2 rounded-lg">
                  <Wrench size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">تفاصيل المشكلة</h2>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">نوع الخدمة</label>
                <select required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                  <option value="">اختر الخدمة</option>
                  {mockCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">عنوان المشكلة</label>
                <input type="text" required placeholder="مثال: تكييف لا يبرد" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">وصف المشكلة</label>
                <textarea required rows={4} placeholder="اشرح المشكلة بالتفصيل لمساعدة الفني في فهم المطلوب..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 resize-none"></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">مستوى الاستعجال</label>
                <div className="grid grid-cols-3 gap-3">
                  {['عادي', 'عاجل', 'طارئ'].map((level) => (
                    <label key={level} className="cursor-pointer">
                      <input type="radio" name="urgency" value={level} className="peer sr-only" required />
                      <div className="text-center py-3 px-2 rounded-xl border border-gray-200 text-gray-600 peer-checked:border-primary-600 peer-checked:bg-primary-50 peer-checked:text-primary-700 peer-checked:font-bold transition-all">
                        {level}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">صور المشكلة (اختياري)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
                  <Upload className="mx-auto text-gray-400 mb-3" size={32} />
                  <p className="text-sm font-medium text-gray-700 mb-1">اضغط لرفع الصور أو اسحبها هنا</p>
                  <p className="text-xs text-gray-500">PNG, JPG حتى 5MB</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="bg-primary-50 text-primary-600 p-2 rounded-lg">
                  <MapPin size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">الموقع</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">المحافظة</label>
                  <select required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                    <option value="">اختر المحافظة</option>
                    <option value="cairo">القاهرة</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">المنطقة</label>
                  <select required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                    <option value="">اختر المنطقة</option>
                    <option value="nasrcity">مدينة نصر</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">العنوان بالتفصيل</label>
                <input type="text" required placeholder="رقم العمارة، الشارع، رقم الشقة..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">علامة مميزة (اختياري)</label>
                <input type="text" placeholder="بجوار كذا..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>
            </div>
          )}

          {/* Step 3: Schedule */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="bg-primary-50 text-primary-600 p-2 rounded-lg">
                  <Calendar size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">الموعد المناسب</h2>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">التاريخ</label>
                <input type="date" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الوقت</label>
                <select required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500">
                  <option value="">اختر الوقت</option>
                  <option value="morning">صباحاً (9 - 12)</option>
                  <option value="afternoon">ظهراً (12 - 4)</option>
                  <option value="evening">مساءً (4 - 8)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الميزانية المقترحة (اختياري)</label>
                <input type="number" placeholder="مثال: 200 ج.م" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500" />
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                <div className="bg-primary-50 text-primary-600 p-2 rounded-lg">
                  <CheckCircle2 size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900">مراجعة الطلب</h2>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-500">الخدمة</span>
                  <span className="font-bold text-gray-900">كهرباء - تصليح عطل</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-500">الاستعجال</span>
                  <span className="font-bold text-red-600">طارئ</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-gray-500">الموقع</span>
                  <span className="font-bold text-gray-900 text-left">القاهرة، مدينة نصر<br/>شارع مكرم عبيد</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">الموعد</span>
                  <span className="font-bold text-gray-900 text-left">2023-11-20<br/>صباحاً</span>
                </div>
                {preSelectedTech && (
                  <div className="flex justify-between pt-4 border-t border-gray-200">
                    <span className="text-gray-500">الفني المطلوب</span>
                    <span className="font-bold text-primary-600 text-left">أحمد محمود</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-8 flex gap-4 pt-6 border-t border-gray-100">
            {step > 1 && (
              <button 
                type="button" 
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                رجوع
              </button>
            )}
            <button 
              type="submit"
              className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-700 transition-colors shadow-sm"
            >
              {step === 4 ? 'إرسال الطلب' : 'التالي'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
