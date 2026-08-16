import DashboardLayout from '../components/layout/DashboardLayout';
import { Home, ClipboardList, Wallet, Star, MessageSquare, User, Settings, Bell } from 'lucide-react';

export default function TechnicianLayout() {
  const navItems = [
    { name: 'الرئيسية', path: '/technician/dashboard', icon: Home },
    { name: 'الطلبات الجديدة', path: '/technician/requests', icon: Bell },
    { name: 'طلباتي', path: '/technician/jobs', icon: ClipboardList },
    { name: 'الأرباح', path: '/technician/earnings', icon: Wallet },
    { name: 'التقييمات', path: '/technician/reviews', icon: Star },
    { name: 'المحادثات', path: '/technician/messages', icon: MessageSquare },
    { name: 'الملف الشخصي', path: '/technician/profile', icon: User },
    { name: 'الإعدادات', path: '/technician/settings', icon: Settings },
  ];

  return <DashboardLayout items={navItems} userRole="technician" userName="أحمد محمود" />;
}
