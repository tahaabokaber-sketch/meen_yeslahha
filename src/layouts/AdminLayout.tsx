import DashboardLayout from '../components/layout/DashboardLayout';
import { Home, Users, Wrench, ClipboardList, Layers, Star, AlertTriangle, BarChart3, Settings } from 'lucide-react';

export default function AdminLayout() {
  const navItems = [
    { name: 'الرئيسية', path: '/admin', icon: Home },
    { name: 'العملاء', path: '/admin/users', icon: Users },
    { name: 'الفنيون', path: '/admin/technicians', icon: Wrench },
    { name: 'الطلبات', path: '/admin/requests', icon: ClipboardList },
    { name: 'الخدمات', path: '/admin/services', icon: Layers },
    { name: 'التقييمات', path: '/admin/reviews', icon: Star },
    { name: 'الشكاوى', path: '/admin/complaints', icon: AlertTriangle },
    { name: 'الإحصائيات', path: '/admin/statistics', icon: BarChart3 },
    { name: 'الإعدادات', path: '/admin/settings', icon: Settings },
  ];

  return <DashboardLayout items={navItems} userRole="admin" userName="مدير النظام" />;
}
