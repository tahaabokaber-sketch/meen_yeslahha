import { Link } from 'react-router-dom';
import { 
  ArrowLeft, Star, ShieldCheck, Clock, Wallet, 
  Zap, Droplets, Wind, MonitorSmartphone, Hammer, PaintRoller, Home as HomeIcon, Sparkles, ChevronLeft
} from 'lucide-react';
import { motion } from 'framer-motion';
import { mockTechnicians } from '../data/mockData';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const categories = [
    { id: '1', name: 'كهرباء', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: '2', name: 'سباكة', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: '3', name: 'تكييف', icon: Wind, color: 'text-cyan-500', bg: 'bg-cyan-50' },
    { id: '4', name: 'أجهزة منزلية', icon: MonitorSmartphone, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: '5', name: 'نجارة', icon: Hammer, color: 'text-orange-700', bg: 'bg-orange-50' },
    { id: '6', name: 'دهانات', icon: PaintRoller, color: 'text-pink-500', bg: 'bg-pink-50' },
    { id: '7', name: 'تشطيبات', icon: HomeIcon, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { id: '8', name: 'تنظيف', icon: Sparkles, color: 'text-teal-500', bg: 'bg-teal-50' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-white pt-20 pb-32 lg:pt-28 lg:pb-40">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
          <div className="absolute -bottom-32 left-1/2 w-[500px] h-[500px] bg-pink-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-right"
            >
              <motion.div variants={fadeIn} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary-50 border border-primary-100">
                <span className="text-primary-700 font-bold text-sm">أفضل منصة للصيانة المنزلية في مصر ✨</span>
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                عندك حاجة بايظة؟ <br />
                <span className="text-gradient">إحنا نعرف مين يصلحها.</span>
              </motion.h1>
              <motion.p variants={fadeIn} className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                اطلب فني موثوق قريب منك، قارن العروض، وتابع طلب الصيانة من مكان واحد بكل سهولة وأمان وتجربة مستخدم لا مثيل لها.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <Link to="/register" className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 hover:shadow-[0_8px_30px_rgb(99,102,241,0.4)] transition-all duration-300 text-center flex items-center justify-center gap-2 transform hover:-translate-y-1">
                  اطلب فني الآن
                  <ArrowLeft size={20} />
                </Link>
                <Link to="/register?role=technician" className="glass-card text-slate-800 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/90 transition-all duration-300 text-center transform hover:-translate-y-1">
                  انضم كفني
                </Link>
              </motion.div>
              
              <motion.div variants={fadeIn} className="mt-10 flex items-center gap-4 text-slate-500">
                <div className="flex -space-x-2 space-x-reverse">
                  <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=1" alt="" />
                  <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=2" alt="" />
                  <img className="w-10 h-10 rounded-full border-2 border-white" src="https://i.pravatar.cc/100?img=3" alt="" />
                </div>
                <div className="text-sm font-medium">
                  أكثر من <span className="text-primary-600 font-bold">10,000+</span> عميل يثقون بنا
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative hidden lg:block z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-indigo-300 rounded-[3rem] transform rotate-3 scale-105 opacity-20 blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="فني صيانة" 
                className="relative rounded-[3rem] shadow-2xl object-cover h-[600px] w-full"
              />
              
              {/* Floating Elements */}
              <motion.div 
                className="absolute top-10 -right-8 glass-card p-4 rounded-2xl flex items-center gap-4 animate-float"
                style={{ animationDelay: '0s' }}
              >
                <div className="bg-yellow-100 p-3 rounded-xl text-yellow-600">
                  <Star size={24} className="fill-yellow-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">4.9/5 متوسط التقييم</p>
                  <p className="text-sm text-slate-500">جودة مضمونة</p>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-20 -left-12 glass-card p-4 rounded-2xl flex items-center gap-4 animate-float"
                style={{ animationDelay: '2s' }}
              >
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">فنيون معتمدون</p>
                  <p className="text-sm text-slate-500">تم مراجعة هويتهم</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">إيه اللي محتاج يتصلح؟</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">اختار الخدمة اللي محتاجها وهنوصلك بأفضل الفنيين المحترفين في أسرع وقت</p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {categories.map((cat) => (
              <motion.div key={cat.id} variants={fadeIn}>
                <Link 
                  to={`/services/${cat.id}`}
                  className="bg-white p-8 rounded-3xl hover-card-effect border border-slate-100 group text-center block h-full"
                >
                  <div className={`${cat.bg} ${cat.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <cat.icon size={36} />
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 mb-2">{cat.name}</h3>
                  <div className="flex items-center justify-center gap-1 text-sm text-primary-600 font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>اطلب الخدمة</span>
                    <ChevronLeft size={16} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          
          <div className="text-center mt-16">
            <Link to="/services" className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-2xl border border-primary-100 hover:bg-primary-50 transition-colors shadow-sm">
              عرض كل الخدمات
              <ArrowLeft size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6">إزاي تطلب فني؟</h2>
            <p className="text-xl text-slate-600">خطوات بسيطة وسريعة لإنهاء مشكلتك باحترافية</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            <div className="hidden md:block absolute top-12 right-0 left-0 h-1 bg-gradient-to-l from-primary-100 via-primary-300 to-primary-100 rounded-full z-0 opacity-50"></div>
            
            {[
              { num: '1', title: 'حدد المشكلة', desc: 'اختار الخدمة المناسبة' },
              { num: '2', title: 'اكتب تفاصيل الطلب', desc: 'اشرح المشكلة وارفع صور' },
              { num: '3', title: 'شوف العروض', desc: 'قارن بين الفنيين المتاحين' },
              { num: '4', title: 'اختار الفني', desc: 'بناءً على التقييم والسعر' },
              { num: '5', title: 'استلم وقيم', desc: 'تأكد من الخدمة وقيم الفني' },
            ].map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative z-10 text-center group"
              >
                <div className="w-24 h-24 mx-auto bg-white border-[6px] border-primary-50 rounded-full flex items-center justify-center mb-6 shadow-xl text-3xl font-black text-primary-600 group-hover:scale-110 group-hover:border-primary-100 transition-all duration-300 group-hover:shadow-primary-500/20">
                  {step.num}
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-3">{step.title}</h3>
                <p className="text-base text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Technicians */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">فنيون مميزون</h2>
              <p className="text-xl text-slate-600">نخبة من أفضل الفنيين المعتمدين في منطقتك</p>
            </motion.div>
            <Link to="/technicians" className="hidden md:flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 bg-white px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all">
              عرض كل الفنيين
              <ArrowLeft size={20} />
            </Link>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {mockTechnicians.slice(0, 4).map((tech) => (
              <motion.div key={tech.id} variants={fadeIn}>
                <div className="bg-white rounded-3xl shadow-sm hover-card-effect border border-slate-100 p-8 flex flex-col h-full relative overflow-hidden">
                  {/* Decorative background behind avatar */}
                  <div className="absolute top-0 right-0 w-full h-24 bg-gradient-to-br from-primary-50 to-indigo-50"></div>
                  
                  <div className="relative flex flex-col items-center mb-6 text-center">
                    <div className="relative mb-4">
                      <img src={tech.avatar} alt={tech.name} className="w-24 h-24 rounded-2xl object-cover shadow-lg border-4 border-white" />
                      {tech.isVerified && (
                        <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm">
                          <ShieldCheck size={24} className="text-blue-500" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-xl text-slate-900 mb-1">{tech.name}</h3>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">{tech.specialty}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8 text-sm bg-slate-50 p-4 rounded-2xl">
                    <div className="flex flex-col items-center gap-1">
                      <div className="flex items-center gap-1 text-yellow-500 font-bold">
                        <Star size={16} className="fill-yellow-500" />
                        {tech.rating}
                      </div>
                      <span className="text-slate-500 text-xs">التقييم</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 border-r border-slate-200">
                      <div className="flex items-center gap-1 text-slate-900 font-bold">
                        {tech.startingPrice} <span className="text-xs font-normal">ج.م</span>
                      </div>
                      <span className="text-slate-500 text-xs">بداية السعر</span>
                    </div>
                  </div>

                  <Link 
                    to={`/technicians/${tech.id}`}
                    className="mt-auto w-full py-3.5 rounded-xl bg-slate-900 text-white font-bold text-center hover:bg-primary-600 transition-colors shadow-md"
                  >
                    عرض الملف الشخصي
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-primary-900/50 to-indigo-900/50 mix-blend-overlay"></div>
          {/* Subtle noise/texture would be nice here in a real app */}
        </div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight">محتاج فني شاطر؟ <br/><span className="text-primary-400">خلينا نساعدك فوراً.</span></h2>
            <p className="text-2xl text-slate-300 mb-12">انضم لآلاف العملاء اللي بيثقوا في "مين يصلحها؟" يومياً</p>
            <Link to="/register" className="bg-white text-slate-900 px-12 py-5 rounded-2xl font-black text-xl hover:bg-primary-50 transition-colors shadow-2xl hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] inline-flex items-center gap-3 transform hover:-translate-y-1">
              ابدأ طلبك الآن مجاناً
              <ArrowLeft size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

