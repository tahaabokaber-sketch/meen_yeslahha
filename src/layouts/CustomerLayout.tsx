import DashboardLayout from '../components/layout/DashboardLayout';
import { Home, ClipboardList, PlusCircle, MessageSquare, Users, User, Settings } from 'lucide-react';

export default function CustomerLayout() {
  const navItems = [
    { name: 'الرئيسية', path: '/dashboard', icon: Home },
    { name: 'طلباتي', path: '/dashboard/requests', icon: ClipboardList },
    { name: 'إنشاء طلب', path: '/dashboard/requests/new', icon: PlusCircle },
    { name: 'المحادثات', path: '/dashboard/messages', icon: MessageSquare },
    { name: 'الفنيون', path: '/technicians', icon: Users },
    { name: 'الملف الشخصي', path: '/dashboard/profile', icon: User },
    { name: 'الإعدادات', path: '/dashboard/settings', icon: Settings },
  ];

  return <DashboardLayout items={navItems} userRole="customer" userName="طارق إبراهيم" />;
}
