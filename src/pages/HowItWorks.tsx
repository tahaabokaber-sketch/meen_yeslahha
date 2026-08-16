import { Wrench, User, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

export default function HowItWorks() {
  const customerSteps = [
    { title: 'سجل حسابك', desc: 'خطوة بسيطة هتاخد دقيقة واحدة بس عشان تبدأ.' },
    { title: 'اختار الخدمة', desc: 'اختار نوع الخدمة اللي محتاجها من قائمة خدماتنا المتنوعة.' },
    { title: 'اكتب تفاصيل الطلب', desc: 'اشرح المشكلة وارفع صور لو أمكن عشان الفني يفهم المطلوب.' },
    { title: 'شوف العروض', desc: 'الفنيين القريبين منك هيشوفوا طلبك ويبعتولك عروضهم.' },
    { title: 'اختار الفني المناسب', desc: 'قارن بين العروض بناءً على السعر وتقييمات الفني.' },
    { title: 'استلم الخدمة', desc: 'الفني هيجي في الميعاد المحدد عشان يحل المشكلة.' },
    { title: 'قيم تجربتك', desc: 'تقييمك بيساعدنا نحافظ على جودة الخدمة في المنصة.' }
  ];

  const techSteps = [
    { title: 'سجل كفني', desc: 'اكتب بياناتك وتخصصك وسنوات خبرتك.' },
    { title: 'وثق حسابك', desc: 'ارفع أوراقك عشان نراجعها وتاخد علامة الثقة.' },
    { title: 'استقبل الطلبات', desc: 'هيوصلك تنبيهات بطلبات العملاء في منطقتك.' },
    { title: 'قدم عرضك', desc: 'اقرأ تفاصيل الطلب وقدم سعرك المبدئي.' },
    { title: 'نفذ الشغل', desc: 'بعد موافقة العميل، روح نفذ الشغل بأعلى جودة.' },
    { title: 'احصل على تقييم', desc: 'كل تقييم إيجابي بيزود فرصك في طلبات أكتر.' }
  ];

  return (
    <div className="py-20 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-200/40 rounded-full blur-[100px] mix-blend-multiply pointer-events-none transform translate-x-1/3 -translate-y-1/3 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-200/30 rounded-full blur-[100px] mix-blend-multiply pointer-events-none transform -translate-x-1/3 translate-y-1/3 animate-blob" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">كيف تعمل المنصة؟</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">طريقك الأسهل للصيانة المنزلية، سواء كنت عميل أو فني.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Customer Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-[2.5rem] p-8 md:p-10 border border-white"
          >
            <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-100">
              <div className="bg-primary-100 text-primary-600 p-4 rounded-2xl shadow-inner">
                <User size={36} />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900">للعملاء</h2>
                <p className="text-slate-500 font-medium">خطوات طلب الصيانة</p>
              </div>
            </div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-primary-100 before:via-primary-200 before:to-primary-50 rounded-full pr-4"
            >
              {customerSteps.map((step, index) => (
                <motion.div variants={itemVariants} key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-[4px] border-white bg-primary-100 text-primary-700 font-black shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 absolute right-0 translate-x-1/2 md:translate-x-0 md:relative group-hover:scale-110 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
                    {index + 1}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white/60 p-5 rounded-2xl border border-white shadow-sm hover:shadow-md transition-shadow mr-auto md:mr-0 backdrop-blur-sm group-hover:bg-white">
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-12 text-center">
              <Link to="/register" className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                سجل كعميل وابدأ
                <ArrowLeft size={20} />
              </Link>
            </div>
          </motion.div>

          {/* Technician Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass-card rounded-[2.5rem] p-8 md:p-10 border border-white"
          >
            <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-100">
              <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-inner">
                <Wrench size={36} />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900">للفنيين</h2>
                <p className="text-slate-500 font-medium">خطوات الانضمام والعمل</p>
              </div>
            </div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-slate-200 before:via-slate-300 before:to-slate-100 rounded-full pr-4"
            >
              {techSteps.map((step, index) => (
                <motion.div variants={itemVariants} key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-[4px] border-white bg-slate-200 text-slate-800 font-black shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 absolute right-0 translate-x-1/2 md:translate-x-0 md:relative group-hover:scale-110 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                    {index + 1}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white/60 p-5 rounded-2xl border border-white shadow-sm hover:shadow-md transition-shadow mr-auto md:mr-0 backdrop-blur-sm group-hover:bg-white">
                    <h3 className="font-bold text-lg text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-12 text-center">
              <Link to="/register?role=technician" className="inline-flex items-center gap-2 bg-white border-[3px] border-slate-900 text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-900 hover:text-white transition-all shadow-md hover:-translate-y-1">
                انضم كفني للمنصة
                <ArrowLeft size={20} />
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
