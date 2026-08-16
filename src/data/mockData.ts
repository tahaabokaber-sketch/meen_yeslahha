

export type UserRole = 'customer' | 'technician' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
}

export interface Technician extends User {
  specialty: string;
  rating: number;
  completedJobs: number;
  experience: number;
  location: string;
  availability: boolean;
  startingPrice: number;
  bio?: string;
  skills?: string[];
  isVerified: boolean;
  workingAreas: string[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  techniciansCount: number;
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  technicianId?: string;
  serviceId: string;
  title: string;
  description: string;
  urgency: 'عادي' | 'عاجل' | 'طارئ';
  location: {
    governorate: string;
    city: string;
    area: string;
    details: string;
  };
  preferredDate: string;
  preferredTime: string;
  budget?: string;
  status: 'قيد الانتظار' | 'تم القبول' | 'جاري التنفيذ' | 'مكتملة' | 'ملغاة';
  price?: number;
  createdAt: string;
}

export interface Review {
  id: string;
  requestId: string;
  customerId: string;
  technicianId: string;
  rating: number;
  comment: string;
  date: string;
  customerName: string;
}

export const mockCategories: ServiceCategory[] = [
  { id: '1', name: 'كهرباء', description: 'إصلاح أعطال الكهرباء وتركيب الإضاءة', icon: 'Zap', techniciansCount: 120 },
  { id: '2', name: 'سباكة', description: 'تأسيس وصيانة السباكة وحل مشاكل التسريب', icon: 'Droplets', techniciansCount: 95 },
  { id: '3', name: 'تكييف', description: 'صيانة وتنظيف وتركيب التكييفات', icon: 'Wind', techniciansCount: 80 },
  { id: '4', name: 'أجهزة منزلية', description: 'صيانة ثلاجات، غسالات، وبوتجازات', icon: 'MonitorSmartphone', techniciansCount: 110 },
  { id: '5', name: 'نجارة', description: 'تصنيع وصيانة الأثاث والأبواب', icon: 'Hammer', techniciansCount: 65 },
  { id: '6', name: 'دهانات', description: 'أعمال النقاشة والدهانات والديكور', icon: 'PaintRoller', techniciansCount: 85 },
  { id: '7', name: 'تشطيبات', description: 'أعمال المحارة، الجبس بورد، والأرضيات', icon: 'Home', techniciansCount: 50 },
  { id: '8', name: 'تنظيف', description: 'نظافة شاملة للمنازل والمفروشات', icon: 'Sparkles', techniciansCount: 200 },
];

export const mockTechnicians: Technician[] = [
  {
    id: 't1',
    name: 'أحمد محمود',
    email: 'ahmed@example.com',
    phone: '01012345678',
    role: 'technician',
    avatar: 'https://i.pravatar.cc/150?u=a1',
    specialty: 'كهرباء',
    rating: 4.8,
    completedJobs: 145,
    experience: 7,
    location: 'القاهرة، مدينة نصر',
    availability: true,
    startingPrice: 150,
    isVerified: true,
    bio: 'فني كهرباء متخصص في تأسيس وصيانة شبكات الكهرباء المنزلية والذكية.',
    skills: ['تركيب لوحات', 'سمارت هوم', 'صيانة أعطال'],
    workingAreas: ['مدينة نصر', 'مصر الجديدة', 'التجمع الخامس']
  },
  {
    id: 't2',
    name: 'محمد سعيد',
    email: 'mohamed@example.com',
    phone: '01123456789',
    role: 'technician',
    avatar: 'https://i.pravatar.cc/150?u=a2',
    specialty: 'سباكة',
    rating: 4.6,
    completedJobs: 89,
    experience: 5,
    location: 'الجيزة، المهندسين',
    availability: true,
    startingPrice: 200,
    isVerified: true,
    bio: 'خبير في حل مشاكل التسريب وتأسيس الحمامات والمطابخ بأحدث الطرق.',
    skills: ['كشف تسربات', 'تأسيس مواسير', 'تركيب أطقم'],
    workingAreas: ['المهندسين', 'الدقي', 'الزمالك']
  },
  {
    id: 't3',
    name: 'محمود عبدالسلام',
    email: 'mahmoud@example.com',
    phone: '01234567890',
    role: 'technician',
    avatar: 'https://i.pravatar.cc/150?u=a3',
    specialty: 'تكييف',
    rating: 4.9,
    completedJobs: 210,
    experience: 10,
    location: 'الإسكندرية، سموحة',
    availability: false,
    startingPrice: 250,
    isVerified: true,
    bio: 'صيانة وشحن جميع أنواع التكييفات (اسبليت - مركزي - شباك).',
    skills: ['شحن فريون', 'غسيل تكييف', 'فك وتركيب'],
    workingAreas: ['سموحة', 'لوران', 'سيدي جابر']
  },
  {
    id: 't4',
    name: 'كريم مصطفى',
    email: 'karim@example.com',
    phone: '01512345678',
    role: 'technician',
    avatar: 'https://i.pravatar.cc/150?u=a4',
    specialty: 'أجهزة منزلية',
    rating: 4.5,
    completedJobs: 65,
    experience: 3,
    location: 'القاهرة، المعادي',
    availability: true,
    startingPrice: 100,
    isVerified: false,
    bio: 'صيانة ثلاجات وغسالات اتوماتيك بأصلية الضمان.',
    skills: ['غسالات', 'ثلاجات', 'ميكروويف'],
    workingAreas: ['المعادي', 'حلوان', 'المقطم']
  }
];

export const mockRequests: ServiceRequest[] = [
  {
    id: 'REQ-1001',
    customerId: 'c1',
    technicianId: 't1',
    serviceId: '1',
    title: 'انقطاع الكهرباء عن الصالة',
    description: 'يوجد شورت في لوحة المفاتيح الرئيسية عند تشغيل التكييف.',
    urgency: 'طارئ',
    location: {
      governorate: 'القاهرة',
      city: 'مدينة نصر',
      area: 'مكرم عبيد',
      details: 'عمارة 15 شقة 4'
    },
    preferredDate: '2023-11-20',
    preferredTime: '10:00 AM',
    status: 'مكتملة',
    price: 350,
    createdAt: '2023-11-19T08:00:00Z'
  },
  {
    id: 'REQ-1002',
    customerId: 'c1',
    technicianId: 't3',
    serviceId: '3',
    title: 'تكييف لا يبرد',
    description: 'التكييف يخرج هواء ساخن، ربما يحتاج شحن فريون.',
    urgency: 'عادي',
    location: {
      governorate: 'القاهرة',
      city: 'المعادي',
      area: 'دجلة',
      details: 'شارع 200'
    },
    preferredDate: '2023-11-22',
    preferredTime: '02:00 PM',
    status: 'قيد الانتظار',
    createdAt: '2023-11-21T09:30:00Z'
  }
];

export const mockReviews: Review[] = [
  {
    id: 'rev1',
    requestId: 'REQ-1001',
    customerId: 'c1',
    technicianId: 't1',
    rating: 5,
    comment: 'شغل ممتاز ومحترم جداً، جه في الميعاد وحل المشكلة بسرعة.',
    date: '2023-11-20',
    customerName: 'طارق إبراهيم'
  }
];
