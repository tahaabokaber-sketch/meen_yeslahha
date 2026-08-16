import { ShieldCheck, Target, Users, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">عن "مين يصلحها؟"</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            منصة مصرية طموحة بتهدف لتغيير مفهوم الصيانة المنزلية من خلال ربط العملاء بأفضل الفنيين الموثوقين في كل مكان.
          </p>
        </div>

        {/* Story Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">قصتنا</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                بدأت الفكرة لما لاحظنا المعاناة اللي بيواجهها كل بيت مصري لما حاجة تبوظ. رحلة البحث عن فني شاطر، وموثوق، وسعره مناسب كانت دايماً رحلة متعبة ومحبطة.
              </p>
              <p className="text-gray-600 leading-relaxed">
                عشان كده قررنا نبني "مين يصلحها؟" عشان تكون حلقة الوصل الآمنة والسريعة بين البيت المصري وبين الفني المحترف اللي بيدور على فرصة عمل حقيقية يقدر من خلالها يثبت كفاءته ويبني سمعة كويسة.
              </p>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-primary-100 rounded-3xl transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1542013936693-884638332954?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="فريق العمل" 
                className="relative rounded-3xl shadow-lg object-cover h-[300px] w-full"
              />
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">قيمنا الأساسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">الثقة والأمان</h3>
              <p className="text-gray-600">نضمن لك فنيين موثوقين تم التحقق من هويتهم وكفاءتهم.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">السرعة</h3>
              <p className="text-gray-600">نقدر وقتك، لذلك نوفر لك أسرع استجابة لطلباتك.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">الجودة</h3>
              <p className="text-gray-600">لا نتنازل عن أعلى معايير الجودة في كل خدمة نقدمها.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4">المجتمع</h3>
              <p className="text-gray-600">ندعم الفنيين ونساعدهم في تطوير أعمالهم وزيادة دخلهم.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
