import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import SummaryRequestsTab from '@/components/SummaryRequestsTab';
import { ProfessorRequestsTab } from '@/components/ProfessorRequestsTab';
import { 
  Plus, 
  University, 
  BookOpen, 
  Users, 
  Star,
  Check,
  X,
  Edit,
  Trash2,
  ArrowRight,
  Upload,
  FileText,
  Building2,
  Briefcase,
  Download,
  Phone,
  GraduationCap,
  Bell,
  LinkIcon,
  Globe
} from 'lucide-react';
import ProfessorImport from '@/components/ProfessorImport';
import WebScraper from '@/components/WebScraper';
import UniversityDataImport from '@/components/UniversityDataImport';
import GeneralCollegeImport from '@/components/GeneralCollegeImport';

interface University {
  id: string;
  name: string;
  city: string;
  students_count: number;
  professors_count: number;
}

interface College {
  id: string;
  name: string;
  university_id: string;
  universities?: { name: string };
}

interface Department {
  id: string;
  name: string;
  college_id: string;
  colleges?: { 
    name: string; 
    universities?: { name: string } 
  };
}

interface Professor {
  id: string;
  name: string;
  title: string;
  department_id: string;
  subjects: string[];
  rating_avg: number;
  rating_count: number;
}

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  contact_number: string;
  created_at: string;
}

interface MainService {
  id: string;
  icon: string;
  title: string;
  description: string;
  link: string;
  display_order: number;
  is_active: boolean;
}

interface Summary {
  id: string;
  title: string;
  description?: string;
  subject?: string;
  file_url?: string;
  file_name?: string;
  link_url?: string;
  university_id: string;
  college_id: string;
  department_id: string;
  is_approved: boolean;
  created_at: string;
  universities?: { name: string };
  colleges?: { name: string };
  departments?: { name: string };
}

interface Rating {
  id: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  professor_name: string;
  user_email: string;
  created_at: string;
}

interface AppNotification {
  id: string;
  title: string;
  message: string;
  image_url?: string;
  link_url?: string;
  priority: number;
  is_active: boolean;
  created_at: string;
}

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [universities, setUniversities] = useState<University[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [mainServices, setMainServices] = useState<MainService[]>([]);
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [pendingRatings, setPendingRatings] = useState<Rating[]>([]);
  
  // Form states
  const [universityForm, setUniversityForm] = useState({
    name: '', city: '', students_count: 0, professors_count: 0
  });
  const [collegeForm, setCollegeForm] = useState({
    name: '', university_id: ''
  });
  const [departmentForm, setDepartmentForm] = useState({
    name: '', college_id: '', university_id: ''
  });
  const [professorForm, setProfessorForm] = useState({
    name: '', title: 'دكتور', university_id: '', college_id: '', department_id: '', subjects: '', bio: ''
  });
  const [serviceForm, setServiceForm] = useState({
    title: '', description: '', price: 0, contact_number: ''
  });
  const [mainServiceForm, setMainServiceForm] = useState({
    icon: 'BookOpen', title: '', description: '', link: '', display_order: 0, is_active: true
  });
  const [summaryForm, setSummaryForm] = useState({
    title: '', description: '', subject: '', university_id: '', college_id: '', department_id: '', file: null as File | null, link_url: ''
  });
  const [notificationForm, setNotificationForm] = useState({
    title: '', message: '', image_url: '', link_url: '', priority: 1, is_active: true
  });
  const [newCollegeName, setNewCollegeName] = useState('');
  const [newDepartmentName, setNewDepartmentName] = useState('');

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate('/auth');
      return;
    }
    if (isAdmin) {
      fetchData();
    }
  }, [user, isAdmin, loading, navigate]);

  const fetchData = async () => {
    try {
      // Fetch universities
      const { data: universitiesData } = await supabase
        .from('universities')
        .select('*')
        .order('name');
      if (universitiesData) setUniversities(universitiesData);

      // Fetch colleges with universities
      const { data: collegesData } = await supabase
        .from('colleges')
        .select('*, universities(name)')
        .order('name');
      if (collegesData) setColleges(collegesData);

      // Fetch departments with colleges and universities
      const { data: departmentsData } = await supabase
        .from('departments')
        .select('*, colleges(name, universities(name))')
        .order('name');
      if (departmentsData) setDepartments(departmentsData);

      // Fetch professors with department info
      const { data: professorsData } = await supabase
        .from('professors')
        .select(`
          id, name, title, department_id, subjects, rating_avg, rating_count,
          departments!inner(
            name,
            colleges!inner(
              name,
              universities!inner(name)
            )
          )
        `)
        .order('created_at', { ascending: false });
      if (professorsData) setProfessors(professorsData);

      // Fetch services
      const { data: servicesData } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: false });
      if (servicesData) setServices(servicesData);

      // Fetch main services
      const { data: mainServicesData } = await supabase
        .from('main_services')
        .select('*')
        .order('display_order');
      if (mainServicesData) setMainServices(mainServicesData);

      // Fetch summaries
      const { data: summariesData } = await supabase
        .from('summaries')
        .select(`
          id, title, description, subject, file_url, file_name, link_url, is_approved, created_at, university_id, college_id, department_id,
          universities(name),
          colleges(name),
          departments(name)
        `)
        .order('created_at', { ascending: false });
      if (summariesData) setSummaries(summariesData);

      // Fetch notifications
      const { data: notificationsData } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false });
      if (notificationsData) setNotifications(notificationsData);

      // Fetch pending ratings
      const { data: ratingsData } = await supabase
        .from('ratings')
        .select(`
          id, rating, comment, is_approved, created_at,
          professors!inner(name)
        `)
        .eq('is_approved', false)
        .order('created_at', { ascending: false });
      
      if (ratingsData) {
        const formattedRatings = ratingsData.map(rating => ({
          id: rating.id,
          rating: rating.rating,
          comment: rating.comment,
          is_approved: rating.is_approved,
          professor_name: rating.professors.name,
          user_email: 'مستخدم مجهول',
          created_at: rating.created_at
        }));
        setPendingRatings(formattedRatings);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const addUniversity = async () => {
    if (!universityForm.name.trim() || !universityForm.city.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال جميع البيانات المطلوبة',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('universities')
      .insert([universityForm]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الجامعة بنجاح' });
      setUniversityForm({ name: '', city: '', students_count: 0, professors_count: 0 });
      fetchData();
    }
  };

  const deleteUniversity = async (universityId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الجامعة؟')) return;

    const { error } = await supabase
      .from('universities')
      .delete()
      .eq('id', universityId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف الجامعة بنجاح' });
      fetchData();
    }
  };

  const addCollege = async () => {
    if (!collegeForm.name.trim() || !collegeForm.university_id) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال جميع البيانات المطلوبة',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('colleges')
      .insert([collegeForm]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الكلية بنجاح' });
      setCollegeForm({ name: '', university_id: '' });
      fetchData();
    }
  };

  const addCollegeInline = async (universityId: string) => {
    if (!newCollegeName.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال اسم الكلية',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('colleges')
      .insert([{ name: newCollegeName, university_id: universityId }]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الكلية بنجاح' });
      setNewCollegeName('');
      fetchData();
    }
  };

  const deleteCollege = async (collegeId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الكلية؟')) return;

    const { error } = await supabase
      .from('colleges')
      .delete()
      .eq('id', collegeId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف الكلية بنجاح' });
      fetchData();
    }
  };

  const addDepartment = async () => {
    if (!departmentForm.name.trim() || !departmentForm.college_id) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال جميع البيانات المطلوبة',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('departments')
      .insert([{ name: departmentForm.name, college_id: departmentForm.college_id }]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة القسم بنجاح' });
      setDepartmentForm({ name: '', college_id: '', university_id: '' });
      fetchData();
    }
  };

  const addDepartmentInline = async (collegeId: string) => {
    if (!newDepartmentName.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال اسم القسم',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('departments')
      .insert([{ name: newDepartmentName, college_id: collegeId }]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة القسم بنجاح' });
      setNewDepartmentName('');
      fetchData();
    }
  };

  const deleteDepartment = async (departmentId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا القسم؟')) return;

    const { error } = await supabase
      .from('departments')
      .delete()
      .eq('id', departmentId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف القسم بنجاح' });
      fetchData();
    }
  };

  const addProfessor = async () => {
    if (!professorForm.name.trim() || !professorForm.department_id) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال جميع البيانات المطلوبة',
        variant: 'destructive',
      });
      return;
    }

    const subjects = professorForm.subjects.split(',').map(s => s.trim()).filter(s => s);
    
    const { error } = await supabase
      .from('professors')
      .insert([{
        name: professorForm.name,
        title: professorForm.title,
        department_id: professorForm.department_id,
        subjects,
        bio: professorForm.bio
      }]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الدكتور بنجاح' });
      setProfessorForm({ 
        name: '', title: 'دكتور', university_id: '', college_id: '', department_id: '', subjects: '', bio: '' 
      });
      fetchData();
    }
  };

  const deleteProfessor = async (professorId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الدكتور؟')) return;

    const { error } = await supabase
      .from('professors')
      .delete()
      .eq('id', professorId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف الدكتور بنجاح' });
      fetchData();
    }
  };

  const addService = async () => {
    if (!serviceForm.title.trim() || !serviceForm.contact_number.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال العنوان ورقم التواصل على الأقل',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('services')
      .insert([serviceForm]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الخدمة بنجاح' });
      setServiceForm({ title: '', description: '', price: 0, contact_number: '' });
      fetchData();
    }
  };

  const deleteService = async (serviceId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الخدمة؟')) return;

    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', serviceId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف الخدمة بنجاح' });
      fetchData();
    }
  };

  const addMainService = async () => {
    if (!mainServiceForm.title.trim() || !mainServiceForm.link.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال العنوان والرابط على الأقل',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('main_services')
      .insert([mainServiceForm]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الخدمة الرئيسية بنجاح' });
      setMainServiceForm({ icon: 'BookOpen', title: '', description: '', link: '', display_order: 0, is_active: true });
      fetchData();
    }
  };

  const deleteMainService = async (serviceId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الخدمة الرئيسية؟')) return;

    const { error } = await supabase
      .from('main_services')
      .delete()
      .eq('id', serviceId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف الخدمة الرئيسية بنجاح' });
      fetchData();
    }
  };

  const toggleMainServiceStatus = async (serviceId: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('main_services')
      .update({ is_active: !currentStatus })
      .eq('id', serviceId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: currentStatus ? 'تم إخفاء الخدمة' : 'تم تفعيل الخدمة' });
      fetchData();
    }
  };

  const uploadSummary = async () => {
    if (!summaryForm.title.trim() || !summaryForm.department_id || (!summaryForm.file && !summaryForm.link_url.trim())) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال جميع البيانات المطلوبة واختيار ملف أو رابط',
        variant: 'destructive',
      });
      return;
    }

    try {
      let fileUrl = summaryForm.link_url;
      let fileName = summaryForm.title;

      // Upload file if provided
      if (summaryForm.file) {
        const fileExt = summaryForm.file.name.split('.').pop();
        fileName = `${Date.now()}.${fileExt}`;
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('summaries')
          .upload(fileName, summaryForm.file);

        if (uploadError) {
          toast({
            title: 'خطأ في رفع الملف',
            description: uploadError.message,
            variant: 'destructive',
          });
          return;
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('summaries')
          .getPublicUrl(fileName);

        fileUrl = publicUrl;
        fileName = summaryForm.file.name;
      }

      // Save summary info to database
      const { error } = await supabase
        .from('summaries')
        .insert([{
          title: summaryForm.title,
          description: summaryForm.description,
          subject: summaryForm.subject,
          file_url: fileUrl,
          file_name: fileName,
          link_url: summaryForm.link_url || null,
          university_id: summaryForm.university_id,
          college_id: summaryForm.college_id,
          department_id: summaryForm.department_id,
          uploaded_by: user?.id,
          is_approved: true
        }]);

      if (error) {
        toast({
          title: 'خطأ',
          description: error.message,
          variant: 'destructive',
        });
      } else {
        toast({ title: 'تم رفع الملخص بنجاح' });
        setSummaryForm({
          title: '', description: '', subject: '', university_id: '', college_id: '', department_id: '', file: null, link_url: ''
        });
        fetchData();
      }
    } catch (error) {
      console.error('Error uploading summary:', error);
      toast({
        title: 'خطأ',
        description: 'حدث خطأ في رفع الملخص',
        variant: 'destructive',
      });
    }
  };

  const deleteSummary = async (summaryId: string, fileName: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الملخص؟')) return;

    try {
      // Delete from storage
      await supabase.storage
        .from('summaries')
        .remove([fileName]);

      // Delete from database
      const { error } = await supabase
        .from('summaries')
        .delete()
        .eq('id', summaryId);

      if (error) {
        toast({
          title: 'خطأ',
          description: error.message,
          variant: 'destructive',
        });
      } else {
        toast({ title: 'تم حذف الملخص بنجاح' });
        fetchData();
      }
    } catch (error) {
      console.error('Error deleting summary:', error);
      toast({
        title: 'خطأ',
        description: 'حدث خطأ في حذف الملخص',
        variant: 'destructive',
      });
    }
  };

  const approveRating = async (ratingId: string, approve: boolean) => {
    const { error } = await supabase
      .from('ratings')
      .update({ is_approved: approve })
      .eq('id', ratingId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: approve ? 'تم قبول التقييم' : 'تم رفض التقييم' });
      fetchData();
    }
  };

  const approveAllRatings = async () => {
    if (!confirm('هل أنت متأكد من قبول جميع التقييمات المعلقة؟')) return;

    try {
      const { error } = await supabase
        .from('ratings')
        .update({ is_approved: true })
        .eq('is_approved', false);
      
      if (error) throw error;

      toast({ 
        title: 'تم قبول جميع التقييمات', 
        description: `تم قبول ${pendingRatings.length} تقييم بنجاح`
      });
      fetchData();
    } catch (error) {
      console.error('Error approving all ratings:', error);
      toast({
        title: 'خطأ',
        description: 'حدث خطأ في قبول التقييمات',
        variant: 'destructive',
      });
    }
  };

  const addNotification = async () => {
    if (!notificationForm.title.trim() || !notificationForm.message.trim()) {
      toast({
        title: 'خطأ',
        description: 'يرجى إدخال العنوان والرسالة',
        variant: 'destructive',
      });
      return;
    }

    const { error } = await supabase
      .from('notifications')
      .insert([notificationForm]);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم إضافة الإشعار بنجاح' });
      setNotificationForm({
        title: '', message: '', image_url: '', link_url: '', priority: 1, is_active: true
      });
      fetchData();
    }
  };

  const deleteNotification = async (notificationId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الإشعار؟')) return;

    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', notificationId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: 'تم حذف الإشعار بنجاح' });
      fetchData();
    }
  };

  const toggleNotificationStatus = async (notificationId: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('notifications')
      .update({ is_active: !currentStatus })
      .eq('id', notificationId);
    
    if (error) {
      toast({
        title: 'خطأ',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      toast({ title: currentStatus ? 'تم إخفاء الإشعار' : 'تم تفعيل الإشعار' });
      fetchData();
    }
  };

  const getFilteredColleges = () => {
    return professorForm.university_id 
      ? colleges.filter(college => college.university_id === professorForm.university_id)
      : [];
  };

  const getFilteredDepartments = () => {
    return professorForm.college_id 
      ? departments.filter(dept => dept.college_id === professorForm.college_id)
      : [];
  };

  const getSummaryFilteredColleges = () => {
    return summaryForm.university_id 
      ? colleges.filter(college => college.university_id === summaryForm.university_id)
      : [];
  };

  const getSummaryFilteredDepartments = () => {
    return summaryForm.college_id 
      ? departments.filter(dept => dept.college_id === summaryForm.college_id)
      : [];
  };

  const getDepartmentFilteredColleges = () => {
    return departmentForm.university_id 
      ? colleges.filter(college => college.university_id === departmentForm.university_id)
      : [];
  };

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">جاري التحميل...</div>;
  }

  if (!isAdmin) {
    return <div className="text-center mt-8">غير مصرح لك بالوصول لهذه الصفحة</div>;
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4" dir="rtl">
      <div className="container mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowRight className="w-4 h-4" />
              العودة للرئيسية
            </Button>
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">لوحة الإدارة</h1>
          <p className="text-muted-foreground">إدارة الجامعات والكليات والدكاترة والخدمات والملخصات</p>
        </div>

        <Tabs defaultValue="universities" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:grid-cols-12 xl:grid-cols-13">
            <TabsTrigger value="universities" className="flex items-center gap-1 text-xs">
              <University className="h-3 w-3" />
              الجامعات
            </TabsTrigger>
            <TabsTrigger value="import-data" className="flex items-center gap-1 text-xs">
              <Upload className="h-3 w-3" />
              استيراد
            </TabsTrigger>
            <TabsTrigger value="general-colleges" className="flex items-center gap-1 text-xs">
              <Building2 className="h-3 w-3" />
              كليات عامة
            </TabsTrigger>
            <TabsTrigger value="colleges" className="flex items-center gap-1 text-xs">
              <Building2 className="h-3 w-3" />
              الكليات
            </TabsTrigger>
            <TabsTrigger value="departments" className="flex items-center gap-1 text-xs">
              <GraduationCap className="h-3 w-3" />
              التخصصات
            </TabsTrigger>
            <TabsTrigger value="professors" className="flex items-center gap-1 text-xs">
              <Users className="h-3 w-3" />
              الدكاترة
            </TabsTrigger>
            <TabsTrigger value="main-services" className="flex items-center gap-1 text-xs">
              <Star className="h-3 w-3" />
              خدمات رئيسية
            </TabsTrigger>
            <TabsTrigger value="services" className="flex items-center gap-1 text-xs">
              <Briefcase className="h-3 w-3" />
              خدمات إضافية
            </TabsTrigger>
            <TabsTrigger value="summaries" className="flex items-center gap-1 text-xs">
              <FileText className="h-3 w-3" />
              الملخصات
            </TabsTrigger>
            <TabsTrigger value="summary-requests" className="flex items-center gap-1 text-xs">
              <Upload className="h-3 w-3" />
              طلبات
            </TabsTrigger>
            <TabsTrigger value="professor-requests" className="flex items-center gap-1 text-xs">
              <Users className="h-3 w-3" />
              طلبات د
            </TabsTrigger>
            <TabsTrigger value="professor-import" className="flex items-center gap-1 text-xs">
              <Download className="h-3 w-3" />
              استيراد د
            </TabsTrigger>
            <TabsTrigger value="scraper" className="flex items-center gap-1 text-xs">
              <Globe className="h-3 w-3" />
              استخراج
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-1 text-xs">
              <Bell className="h-3 w-3" />
              الإشعارات
            </TabsTrigger>
            <TabsTrigger value="ratings" className="flex items-center gap-1 text-xs">
              <Star className="h-3 w-3" />
              التقييمات
            </TabsTrigger>
          </TabsList>

          {/* General Colleges Tab */}
          <TabsContent value="general-colleges" className="space-y-6">
            <GeneralCollegeImport />
          </TabsContent>

          {/* Import Data Tab */}
          <TabsContent value="import-data" className="space-y-6">
            <UniversityDataImport />
          </TabsContent>

          {/* Universities Tab */}
          <TabsContent value="universities" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة سريعة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Tabs defaultValue="add-university" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="add-university">جامعة</TabsTrigger>
                    <TabsTrigger value="add-college">كلية</TabsTrigger>
                    <TabsTrigger value="add-department">تخصص</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="add-university" className="space-y-4 mt-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>اسم الجامعة</Label>
                        <Input
                          value={universityForm.name}
                          onChange={(e) => setUniversityForm({...universityForm, name: e.target.value})}
                          placeholder="اسم الجامعة"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>المدينة</Label>
                        <Input
                          value={universityForm.city}
                          onChange={(e) => setUniversityForm({...universityForm, city: e.target.value})}
                          placeholder="المدينة"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>عدد الطلاب</Label>
                        <Input
                          type="number"
                          value={universityForm.students_count}
                          onChange={(e) => setUniversityForm({...universityForm, students_count: parseInt(e.target.value) || 0})}
                          placeholder="عدد الطلاب"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>عدد الأساتذة</Label>
                        <Input
                          type="number"
                          value={universityForm.professors_count}
                          onChange={(e) => setUniversityForm({...universityForm, professors_count: parseInt(e.target.value) || 0})}
                          placeholder="عدد الأساتذة"
                        />
                      </div>
                    </div>
                    <Button onClick={addUniversity} className="bg-gradient-primary hover:opacity-90">
                      إضافة الجامعة
                    </Button>
                  </TabsContent>

                  <TabsContent value="add-college" className="space-y-4 mt-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>اسم الكلية</Label>
                        <Input
                          value={collegeForm.name}
                          onChange={(e) => setCollegeForm({...collegeForm, name: e.target.value})}
                          placeholder="اسم الكلية"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>الجامعة</Label>
                        <Select
                          value={collegeForm.university_id}
                          onValueChange={(value) => setCollegeForm({...collegeForm, university_id: value})}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر الجامعة" />
                          </SelectTrigger>
                          <SelectContent>
                            {universities.filter(u => u.name.trim()).map((university) => (
                              <SelectItem key={university.id} value={university.id}>
                                {university.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button onClick={addCollege} className="bg-gradient-primary hover:opacity-90">
                      إضافة الكلية
                    </Button>
                  </TabsContent>

                  <TabsContent value="add-department" className="space-y-4 mt-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>اسم التخصص</Label>
                        <Input
                          value={departmentForm.name}
                          onChange={(e) => setDepartmentForm({...departmentForm, name: e.target.value})}
                          placeholder="اسم التخصص"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>الجامعة</Label>
                        <Select
                          value={departmentForm.university_id}
                          onValueChange={(value) => setDepartmentForm({
                            ...departmentForm, 
                            university_id: value,
                            college_id: ''
                          })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر الجامعة" />
                          </SelectTrigger>
                          <SelectContent>
                            {universities.filter(u => u.name.trim()).map((university) => (
                              <SelectItem key={university.id} value={university.id}>
                                {university.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>الكلية</Label>
                        <Select
                          value={departmentForm.college_id}
                          onValueChange={(value) => setDepartmentForm({...departmentForm, college_id: value})}
                          disabled={!departmentForm.university_id}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="اختر الكلية" />
                          </SelectTrigger>
                          <SelectContent>
                            {getDepartmentFilteredColleges().map((college) => (
                              <SelectItem key={college.id} value={college.id}>
                                {college.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <Button onClick={addDepartment} className="bg-gradient-primary hover:opacity-90">
                      إضافة التخصص
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
              {universities.filter(u => u.name.trim()).map((university) => {
                const universityColleges = colleges.filter(c => c.university_id === university.id);
                const universityDepartments = departments.filter(d => 
                  universityColleges.some(c => c.id === d.college_id)
                );
                const universityProfessors = professors.filter(p => 
                  universityDepartments.some(d => d.id === p.department_id)
                );

                return (
                  <Card key={university.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{university.name}</CardTitle>
                          <p className="text-sm text-muted-foreground">{university.city}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteUniversity(university.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>الطلاب: {university.students_count.toLocaleString()}</div>
                        <div>الأساتذة: {university.professors_count}</div>
                      </div>
                      
                      {/* الكليات */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm flex items-center gap-1">
                            <Building2 className="h-4 w-4" />
                            الكليات ({universityColleges.length})
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {universityColleges.slice(0, 3).map((college) => (
                            <Badge key={college.id} variant="outline" className="text-xs">
                              {college.name}
                            </Badge>
                          ))}
                          {universityColleges.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{universityColleges.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* التخصصات */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm flex items-center gap-1">
                            <GraduationCap className="h-4 w-4" />
                            التخصصات ({universityDepartments.length})
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {universityDepartments.slice(0, 4).map((department) => (
                            <Badge key={department.id} variant="secondary" className="text-xs">
                              {department.name}
                            </Badge>
                          ))}
                          {universityDepartments.length > 4 && (
                            <Badge variant="secondary" className="text-xs">
                              +{universityDepartments.length - 4}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* الدكاترة */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-sm flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            الدكاترة ({universityProfessors.length})
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {universityProfessors.slice(0, 3).map((professor) => (
                            <Badge key={professor.id} variant="outline" className="text-xs">
                              {professor.title} {professor.name}
                            </Badge>
                          ))}
                          {universityProfessors.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{universityProfessors.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => {
                            // Navigate to university details or expand view
                          }}
                        >
                          عرض التفاصيل الكاملة
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Colleges Tab */}
          <TabsContent value="colleges" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة كلية جديدة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>اسم الكلية</Label>
                    <Input
                      value={collegeForm.name}
                      onChange={(e) => setCollegeForm({...collegeForm, name: e.target.value})}
                      placeholder="اسم الكلية"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الجامعة</Label>
                    <Select
                      value={collegeForm.university_id}
                      onValueChange={(value) => setCollegeForm({...collegeForm, university_id: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجامعة" />
                      </SelectTrigger>
                      <SelectContent>
                        {universities.map((university) => (
                          <SelectItem key={university.id} value={university.id}>
                            {university.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button onClick={addCollege} className="bg-gradient-primary hover:opacity-90">
                  إضافة الكلية
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {colleges.map((college) => (
                <Card key={college.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{college.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {college.universities?.name}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteCollege(college.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Departments Tab */}
          <TabsContent value="departments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة تخصص جديد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>اسم التخصص</Label>
                    <Input
                      value={departmentForm.name}
                      onChange={(e) => setDepartmentForm({...departmentForm, name: e.target.value})}
                      placeholder="اسم التخصص"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الجامعة</Label>
                    <Select
                      value={departmentForm.university_id}
                      onValueChange={(value) => setDepartmentForm({
                        ...departmentForm, 
                        university_id: value,
                        college_id: ''
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجامعة" />
                      </SelectTrigger>
                      <SelectContent>
                        {universities.map((university) => (
                          <SelectItem key={university.id} value={university.id}>
                            {university.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>الكلية</Label>
                    <Select
                      value={departmentForm.college_id}
                      onValueChange={(value) => setDepartmentForm({...departmentForm, college_id: value})}
                      disabled={!departmentForm.university_id}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الكلية" />
                      </SelectTrigger>
                      <SelectContent>
                        {getDepartmentFilteredColleges().map((college) => (
                          <SelectItem key={college.id} value={college.id}>
                            {college.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button onClick={addDepartment} className="bg-gradient-primary hover:opacity-90">
                  إضافة التخصص
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((department) => (
                <Card key={department.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{department.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {department.colleges?.name} - {department.colleges?.universities?.name}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteDepartment(department.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Professors Tab */}
          <TabsContent value="professors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة دكتور جديد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>اسم الدكتور</Label>
                    <Input
                      value={professorForm.name}
                      onChange={(e) => setProfessorForm({...professorForm, name: e.target.value})}
                      placeholder="اسم الدكتور"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>المسمى الوظيفي</Label>
                    <Select
                      value={professorForm.title}
                      onValueChange={(value) => setProfessorForm({...professorForm, title: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="دكتور">دكتور</SelectItem>
                        <SelectItem value="أستاذ مساعد">أستاذ مساعد</SelectItem>
                        <SelectItem value="أستاذ مشارك">أستاذ مشارك</SelectItem>
                        <SelectItem value="أستاذ">أستاذ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>الجامعة</Label>
                    <Select
                      value={professorForm.university_id}
                      onValueChange={(value) => setProfessorForm({
                        ...professorForm, 
                        university_id: value,
                        college_id: '',
                        department_id: ''
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجامعة" />
                      </SelectTrigger>
                      <SelectContent>
                        {universities.map((university) => (
                          <SelectItem key={university.id} value={university.id}>
                            {university.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>الكلية</Label>
                    <div className="flex gap-2">
                      <Select
                        value={professorForm.college_id}
                        onValueChange={(value) => setProfessorForm({
                          ...professorForm,
                          college_id: value,
                          department_id: ''
                        })}
                        disabled={!professorForm.university_id}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الكلية" />
                        </SelectTrigger>
                        <SelectContent>
                          {getFilteredColleges().map((college) => (
                            <SelectItem key={college.id} value={college.id}>
                              {college.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {professorForm.university_id && (
                      <div className="flex gap-2 mt-2">
                        <Input
                          value={newCollegeName}
                          onChange={(e) => setNewCollegeName(e.target.value)}
                          placeholder="أو أضف كلية جديدة"
                          className="flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => addCollegeInline(professorForm.university_id)}
                          disabled={!newCollegeName.trim()}
                        >
                          إضافة
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>القسم</Label>
                    <div className="flex gap-2">
                      <Select
                        value={professorForm.department_id}
                        onValueChange={(value) => setProfessorForm({...professorForm, department_id: value})}
                        disabled={!professorForm.college_id}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر القسم" />
                        </SelectTrigger>
                        <SelectContent>
                          {getFilteredDepartments().map((department) => (
                            <SelectItem key={department.id} value={department.id}>
                              {department.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {professorForm.college_id && (
                      <div className="flex gap-2 mt-2">
                        <Input
                          value={newDepartmentName}
                          onChange={(e) => setNewDepartmentName(e.target.value)}
                          placeholder="أو أضف قسم جديد"
                          className="flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => addDepartmentInline(professorForm.college_id)}
                          disabled={!newDepartmentName.trim()}
                        >
                          إضافة
                        </Button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>المواد (منفصلة بفاصلة)</Label>
                    <Input
                      value={professorForm.subjects}
                      onChange={(e) => setProfessorForm({...professorForm, subjects: e.target.value})}
                      placeholder="الرياضيات, الفيزياء, الكيمياء"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>نبذة عن الدكتور</Label>
                  <Textarea
                    value={professorForm.bio}
                    onChange={(e) => setProfessorForm({...professorForm, bio: e.target.value})}
                    placeholder="نبذة مختصرة عن الدكتور"
                  />
                </div>
                <Button onClick={addProfessor} className="bg-gradient-primary hover:opacity-90">
                  إضافة الدكتور
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {professors.map((professor) => (
                <Card key={professor.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{professor.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{professor.title}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteProfessor(professor.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-secondary fill-current" />
                        <span>{professor.rating_avg.toFixed(1)} ({professor.rating_count} تقييم)</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {professor.subjects?.slice(0, 2).map((subject) => (
                          <Badge key={subject} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                        {professor.subjects?.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{professor.subjects.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Professor Requests Tab */}
          <TabsContent value="professor-requests" className="space-y-6">
            <ProfessorRequestsTab />
          </TabsContent>

          {/* Main Services Tab */}
          <TabsContent value="main-services" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة خدمة رئيسية جديدة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>عنوان الخدمة</Label>
                    <Input
                      value={mainServiceForm.title}
                      onChange={(e) => setMainServiceForm({...mainServiceForm, title: e.target.value})}
                      placeholder="تقييم الدكاترة"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الأيقونة</Label>
                    <Select
                      value={mainServiceForm.icon}
                      onValueChange={(value) => setMainServiceForm({...mainServiceForm, icon: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Users">Users</SelectItem>
                        <SelectItem value="Calculator">Calculator</SelectItem>
                        <SelectItem value="BookOpen">BookOpen</SelectItem>
                        <SelectItem value="Award">Award</SelectItem>
                        <SelectItem value="FileText">FileText</SelectItem>
                        <SelectItem value="HeadphonesIcon">HeadphonesIcon</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>الرابط</Label>
                    <Input
                      value={mainServiceForm.link}
                      onChange={(e) => setMainServiceForm({...mainServiceForm, link: e.target.value})}
                      placeholder="/professors"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>ترتيب العرض</Label>
                    <Input
                      type="number"
                      value={mainServiceForm.display_order}
                      onChange={(e) => setMainServiceForm({...mainServiceForm, display_order: parseInt(e.target.value) || 0})}
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>وصف الخدمة</Label>
                  <Textarea
                    value={mainServiceForm.description}
                    onChange={(e) => setMainServiceForm({...mainServiceForm, description: e.target.value})}
                    placeholder="وصف مفصل للخدمة"
                  />
                </div>
                <Button onClick={addMainService} className="bg-gradient-primary hover:opacity-90">
                  إضافة الخدمة الرئيسية
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mainServices.map((service) => (
                <Card key={service.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{service.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">{service.icon}</span>
                          <span className="text-xs text-muted-foreground">• الترتيب: {service.display_order}</span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant={service.is_active ? "default" : "outline"}
                          onClick={() => toggleMainServiceStatus(service.id, service.is_active)}
                        >
                          {service.is_active ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteMainService(service.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                      <p className="text-xs text-muted-foreground">الرابط: {service.link}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Additional Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة خدمة جديدة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>عنوان الخدمة</Label>
                    <Input
                      value={serviceForm.title}
                      onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                      placeholder="حل الواجبات"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>رقم التواصل</Label>
                    <Input
                      value={serviceForm.contact_number}
                      onChange={(e) => setServiceForm({...serviceForm, contact_number: e.target.value})}
                      placeholder="05xxxxxxxx"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>السعر (ريال)</Label>
                    <Input
                      type="number"
                      value={serviceForm.price}
                      onChange={(e) => setServiceForm({...serviceForm, price: parseFloat(e.target.value) || 0})}
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>وصف الخدمة</Label>
                  <Textarea
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                    placeholder="وصف مفصل للخدمة المقدمة"
                  />
                </div>
                <Button onClick={addService} className="bg-gradient-primary hover:opacity-90">
                  إضافة الخدمة
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Card key={service.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{service.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{service.contact_number}</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => deleteService(service.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {service.price > 0 && (
                        <div className="text-lg font-semibold text-secondary">{service.price} ريال</div>
                      )}
                      {service.description && (
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Summaries Tab */}
          <TabsContent value="summaries" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  رفع ملخص جديد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>عنوان الملخص</Label>
                    <Input
                      value={summaryForm.title}
                      onChange={(e) => setSummaryForm({...summaryForm, title: e.target.value})}
                      placeholder="عنوان الملخص"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>وصف الملخص</Label>
                    <Input
                      value={summaryForm.description}
                      onChange={(e) => setSummaryForm({...summaryForm, description: e.target.value})}
                      placeholder="وصف مختصر للملخص"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>المادة</Label>
                    <Input
                      value={summaryForm.subject}
                      onChange={(e) => setSummaryForm({...summaryForm, subject: e.target.value})}
                      placeholder="اسم المادة"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>الجامعة</Label>
                    <Select
                      value={summaryForm.university_id}
                      onValueChange={(value) => setSummaryForm({
                        ...summaryForm, 
                        university_id: value,
                        college_id: '',
                        department_id: ''
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الجامعة" />
                      </SelectTrigger>
                      <SelectContent>
                        {universities.map((university) => (
                          <SelectItem key={university.id} value={university.id}>
                            {university.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>الكلية</Label>
                    <Select
                      value={summaryForm.college_id}
                      onValueChange={(value) => setSummaryForm({
                        ...summaryForm,
                        college_id: value,
                        department_id: ''
                      })}
                      disabled={!summaryForm.university_id}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الكلية" />
                      </SelectTrigger>
                      <SelectContent>
                        {getSummaryFilteredColleges().map((college) => (
                          <SelectItem key={college.id} value={college.id}>
                            {college.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>القسم</Label>
                    <Select
                      value={summaryForm.department_id}
                      onValueChange={(value) => setSummaryForm({...summaryForm, department_id: value})}
                      disabled={!summaryForm.college_id}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر القسم" />
                      </SelectTrigger>
                      <SelectContent>
                        {getSummaryFilteredDepartments().map((department) => (
                          <SelectItem key={department.id} value={department.id}>
                            {department.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>الملف أو الرابط</Label>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label className="text-sm">رفع ملف</Label>
                        <Input
                          type="file"
                          accept=".pdf,.doc,.docx,.ppt,.pptx"
                          onChange={(e) => setSummaryForm({...summaryForm, file: e.target.files?.[0] || null, link_url: ''})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm">أو إدخال رابط</Label>
                        <Input
                          type="url"
                          value={summaryForm.link_url}
                          onChange={(e) => setSummaryForm({...summaryForm, link_url: e.target.value, file: null})}
                          placeholder="https://example.com/summary.pdf"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <Button onClick={uploadSummary} className="bg-gradient-primary hover:opacity-90">
                  رفع الملخص
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {summaries.map((summary) => (
                <Card key={summary.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{summary.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {summary.departments?.name} - {summary.colleges?.name}
                        </p>
                        <p className="text-xs text-muted-foreground">{summary.universities?.name}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(summary.file_url, '_blank')}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteSummary(summary.id, summary.file_name)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      تم الرفع: {new Date(summary.created_at).toLocaleDateString('ar-SA')}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  إضافة إشعار جديد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>عنوان الإشعار</Label>
                    <Input
                      value={notificationForm.title}
                      onChange={(e) => setNotificationForm({...notificationForm, title: e.target.value})}
                      placeholder="عنوان الإشعار"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>الأولوية</Label>
                    <Select
                      value={notificationForm.priority.toString()}
                      onValueChange={(value) => setNotificationForm({...notificationForm, priority: parseInt(value)})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">عادي</SelectItem>
                        <SelectItem value="2">مهم</SelectItem>
                        <SelectItem value="3">عاجل</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>رابط الصورة (اختياري)</Label>
                    <Input
                      type="url"
                      value={notificationForm.image_url}
                      onChange={(e) => setNotificationForm({...notificationForm, image_url: e.target.value})}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>رابط خارجي (اختياري)</Label>
                    <Input
                      type="url"
                      value={notificationForm.link_url}
                      onChange={(e) => setNotificationForm({...notificationForm, link_url: e.target.value})}
                      placeholder="https://example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>نص الإشعار</Label>
                  <Textarea
                    value={notificationForm.message}
                    onChange={(e) => setNotificationForm({...notificationForm, message: e.target.value})}
                    placeholder="اكتب نص الإشعار هنا..."
                    rows={3}
                  />
                </div>
                <Button onClick={addNotification} className="bg-gradient-primary hover:opacity-90">
                  إضافة الإشعار
                </Button>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-4">
              {notifications.map((notification) => (
                <Card key={notification.id} className={`${!notification.is_active ? 'opacity-60' : ''}`}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-lg">{notification.title}</CardTitle>
                          <Badge 
                            variant={notification.priority === 3 ? 'destructive' : notification.priority === 2 ? 'default' : 'secondary'}
                          >
                            {notification.priority === 3 ? 'عاجل' : notification.priority === 2 ? 'مهم' : 'عادي'}
                          </Badge>
                          <Badge variant={notification.is_active ? 'default' : 'secondary'}>
                            {notification.is_active ? 'فعال' : 'معطل'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {notification.message}
                        </p>
                        {notification.image_url && (
                          <img 
                            src={notification.image_url} 
                            alt="" 
                            className="w-full h-32 object-cover rounded-md mb-2"
                          />
                        )}
                        {notification.link_url && (
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <LinkIcon className="w-3 h-3" />
                            {notification.link_url}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col gap-1">
                        <Button
                          size="sm"
                          variant={notification.is_active ? "secondary" : "default"}
                          onClick={() => toggleNotificationStatus(notification.id, notification.is_active)}
                        >
                          {notification.is_active ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteNotification(notification.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">
                      تم الإنشاء: {new Date(notification.created_at).toLocaleDateString('ar-SA')}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Professor Import Tab */}
          <TabsContent value="professor-import">
            <ProfessorImport 
              universities={universities}
              colleges={colleges}
              departments={departments}
              onImportSuccess={fetchData}
            />
          </TabsContent>

          {/* Web Scraper Tab */}
          <TabsContent value="web-scraper">
            <WebScraper onImportSuccess={fetchData} />
          </TabsContent>

          {/* Summary Requests Tab */}
          <TabsContent value="summary-requests">
            <SummaryRequestsTab onApprovalSuccess={fetchData} />
          </TabsContent>

          {/* Ratings Tab */}
          <TabsContent value="ratings" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>التقييمات المعلقة ({pendingRatings.length})</CardTitle>
                  {pendingRatings.length > 0 && (
                    <Button 
                      onClick={approveAllRatings}
                      className="bg-gradient-primary hover:opacity-90"
                    >
                      <Check className="h-4 w-4 ml-2" />
                      قبول الكل
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRatings.map((rating) => (
                    <div key={rating.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{rating.professor_name}</h3>
                          <p className="text-sm text-muted-foreground">{rating.user_email}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({length: 5}).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < rating.rating ? 'text-secondary fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      {rating.comment && (
                        <p className="text-sm bg-muted p-3 rounded">{rating.comment}</p>
                      )}
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => approveRating(rating.id, true)}
                          className="bg-gradient-primary hover:opacity-90"
                        >
                          <Check className="h-4 w-4 ml-1" />
                          قبول
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => approveRating(rating.id, false)}
                        >
                          <X className="h-4 w-4 ml-1" />
                          رفض
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  {pendingRatings.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      لا توجد تقييمات معلقة
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;