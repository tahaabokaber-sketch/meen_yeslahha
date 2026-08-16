import { useState } from 'react';
import { Send, Image as ImageIcon, Search } from 'lucide-react';

export default function Messages() {
  const [message, setMessage] = useState('');

  return (
    <div className="h-[calc(100vh-8rem)] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
      
      {/* Contacts Sidebar */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-l border-gray-100 flex flex-col h-1/3 md:h-full shrink-0">
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <input 
              type="text" 
              placeholder="ابحث في المحادثات..." 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-10 py-2.5 text-sm outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {/* Active Contact */}
          <div className="flex items-center gap-3 p-4 bg-primary-50 cursor-pointer border-r-4 border-primary-600">
            <div className="relative">
              <img src="https://i.pravatar.cc/150?u=a1" alt="أحمد محمود" className="w-12 h-12 rounded-full object-cover" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-gray-900 truncate">أحمد محمود</h3>
                <span className="text-xs text-primary-600 font-medium">الآن</span>
              </div>
              <p className="text-sm text-gray-600 truncate">تمام، هكون عندك في الميعاد إن شاء الله.</p>
            </div>
          </div>
          
          {/* Inactive Contact */}
          <div className="flex items-center gap-3 p-4 hover:bg-gray-50 cursor-pointer border-r-4 border-transparent transition-colors">
            <img src="https://i.pravatar.cc/150?u=a3" alt="محمود عبدالسلام" className="w-12 h-12 rounded-full object-cover grayscale" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-gray-900 truncate">محمود عبدالسلام</h3>
                <span className="text-xs text-gray-400">أمس</span>
              </div>
              <p className="text-sm text-gray-500 truncate">شكراً ليك يا فندم.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col h-2/3 md:h-full">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white shrink-0">
          <div className="flex items-center gap-3">
            <img src="https://i.pravatar.cc/150?u=a1" alt="أحمد محمود" className="w-10 h-10 rounded-full object-cover" />
            <div>
              <h3 className="font-bold text-gray-900">أحمد محمود</h3>
              <p className="text-xs text-green-500 font-medium">متصل الآن</p>
            </div>
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs text-gray-500 mb-1">طلب رقم</p>
            <p className="font-bold text-primary-600 text-sm bg-primary-50 px-2 py-0.5 rounded">REQ-1001</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          <div className="flex flex-col gap-1 items-start max-w-[85%]">
            <div className="bg-white border border-gray-100 text-gray-800 p-3 rounded-2xl rounded-tr-sm shadow-sm">
              السلام عليكم، أنا الفني أحمد محمود. استلمت طلبك بخصوص العطل في لوحة الكهرباء.
            </div>
            <span className="text-xs text-gray-400 px-1">10:30 ص</span>
          </div>

          <div className="flex flex-col gap-1 items-end self-end max-w-[85%] ml-auto">
            <div className="bg-primary-600 text-white p-3 rounded-2xl rounded-tl-sm shadow-sm">
              وعليكم السلام، أهلاً بك يا أستاذ أحمد. المشكلة إن الكهرباء بتفصل كل ما أشغل التكييف.
            </div>
            <span className="text-xs text-gray-400 px-1">10:35 ص</span>
          </div>

          <div className="flex flex-col gap-1 items-start max-w-[85%]">
            <div className="bg-white border border-gray-100 text-gray-800 p-3 rounded-2xl rounded-tr-sm shadow-sm">
              تمام، دي مشكلة في القاطع الرئيسي (المفتاح). هحتاج أغيره بواحد أمبير أعلى مناسب لحمل التكييف. هكون عندك بكرة الصبح زي ما حددت في الطلب.
            </div>
            <span className="text-xs text-gray-400 px-1">10:40 ص</span>
          </div>
          
           <div className="flex flex-col gap-1 items-end self-end max-w-[85%] ml-auto">
            <div className="bg-primary-600 text-white p-3 rounded-2xl rounded-tl-sm shadow-sm">
              ممتاز، في انتظارك.
            </div>
            <span className="text-xs text-gray-400 px-1">10:45 ص</span>
          </div>

          <div className="flex flex-col gap-1 items-start max-w-[85%]">
            <div className="bg-white border border-gray-100 text-gray-800 p-3 rounded-2xl rounded-tr-sm shadow-sm">
              تمام، هكون عندك في الميعاد إن شاء الله.
            </div>
            <span className="text-xs text-gray-400 px-1">10:46 ص</span>
          </div>
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-100 shrink-0">
          <form className="flex items-center gap-3" onSubmit={(e) => { e.preventDefault(); setMessage(''); }}>
            <button type="button" className="text-gray-400 hover:text-primary-600 transition-colors p-2 shrink-0">
              <ImageIcon size={24} />
            </button>
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="اكتب رسالتك..." 
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
            <button 
              type="submit" 
              disabled={!message.trim()}
              className="bg-primary-600 text-white p-3 rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              <Send size={20} className="transform rotate-180" />
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
