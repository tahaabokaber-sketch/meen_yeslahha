import { Link } from 'react-router-dom';
import { Wrench, Globe, MessageCircle, Camera, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 text-white mb-6">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Wrench size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight">مين يصلحها؟</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              المنصة الأولى في مصر لربط العملاء بأفضل الفنيين الموثوقين لجميع خدمات الصيانة المنزلية.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <MessageCircle size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Camera size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">روابط سريعة</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">الرئيسية</Link></li>
              <li><Link to="/about" className="hover:text-primary-400 transition-colors">عن المشروع</Link></li>
              <li><Link to="/how-it-works" className="hover:text-primary-400 transition-colors">كيف تعمل المنصة؟</Link></li>
              <li><Link to="/technicians" className="hover:text-primary-400 transition-colors">ابحث عن فني</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">الخدمات</h3>
            <ul className="space-y-4">
              <li><Link to="/services/1" className="hover:text-primary-400 transition-colors">كهرباء</Link></li>
              <li><Link to="/services/2" className="hover:text-primary-400 transition-colors">سباكة</Link></li>
              <li><Link to="/services/3" className="hover:text-primary-400 transition-colors">تكييف</Link></li>
              <li><Link to="/services" className="hover:text-primary-400 transition-colors">عرض كل الخدمات</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="text-primary-500 mt-1" size={20} />
                <span dir="ltr">0100 123 4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-primary-500 mt-1" size={20} />
                <a href="mailto:support@meenyeslahha.com" className="hover:text-primary-400 transition-colors">
                  support@meenyeslahha.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} مين يصلحها؟ جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-white transition-colors">الشروط والأحكام</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
