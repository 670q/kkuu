import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { UserPlus, GraduationCap, Building, BookOpen } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

interface Department {
  id: string;
  name: string;
  college_id: string;
}

interface College {
  id: string;
  name: string;
  university_id: string;
}

interface University {
  id: string;
  name: string;
}

export const ProfessorRequestDialog = () => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [universities, setUniversities] = useState<University[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    name_en: '',
    title: 'دكتور',
    email: '',
    office: '',
    office_hours: '',
    bio: '',
    subjects: '',
    university_id: '',
    college_id: '',
    department_id: '',
    difficulty_level: 'متوسط'
  });
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadUniversities();
  }, []);

  useEffect(() => {
    if (formData.university_id) {
      loadColleges(formData.university_id);
      setFormData(prev => ({ ...prev, college_id: '', department_id: '' }));
    }
  }, [formData.university_id]);

  useEffect(() => {
    if (formData.college_id) {
      loadDepartments(formData.college_id);
      setFormData(prev => ({ ...prev, department_id: '' }));
    }
  }, [formData.college_id]);

  const loadUniversities = async () => {
    try {
      const { data, error } = await supabase
        .from('universities')
        .select('id, name')
        .order('name');
      
      if (error) throw error;
      setUniversities(data || []);
    } catch (error) {
      console.error('Error loading universities:', error);
    }
  };

  const loadColleges = async (universityId: string) => {
    try {
      const { data, error } = await supabase
        .from('colleges')
        .select('id, name, university_id')
        .eq('university_id', universityId)
        .order('name');
      
      if (error) throw error;
      setColleges(data || []);
    } catch (error) {
      console.error('Error loading colleges:', error);
    }
  };

  const loadDepartments = async (collegeId: string) => {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('id, name, college_id')
        .eq('college_id', collegeId)
        .order('name');
      
      if (error) throw error;
      setDepartments(data || []);
    } catch (error) {
      console.error('Error loading departments:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: 'خطأ',
        description: 'يجب تسجيل الدخول أولاً',
        variant: 'destructive'
      });
      return;
    }

    if (!formData.name || !formData.university_id || !formData.college_id || !formData.department_id) {
      toast({
        title: 'بيانات ناقصة',
        description: 'يرجى ملء جميع الحقول المطلوبة',
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const subjectsArray = formData.subjects
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

      const { error } = await supabase
        .from('professor_requests')
        .insert([{
          name: formData.name,
          name_en: formData.name_en || undefined,
          title: formData.title,
          email: formData.email || undefined,
          office: formData.office || undefined,
          office_hours: formData.office_hours || undefined,
          bio: formData.bio || undefined,
          subjects: subjectsArray,
          university_id: formData.university_id,
          college_id: formData.college_id,
          department_id: formData.department_id,
          difficulty_level: formData.difficulty_level,
          requested_by: user.id
        }]);

      if (error) throw error;

      toast({
        title: 'تم إرسال الطلب',
        description: 'سيتم مراجعة طلبك من قبل الإدارة وإضافة الدكتور عند الموافقة',
      });

      setOpen(false);
      setFormData({
        name: '',
        name_en: '',
        title: 'دكتور',
        email: '',
        office: '',
        office_hours: '',
        bio: '',
        subjects: '',
        university_id: '',
        college_id: '',
        department_id: '',
        difficulty_level: 'متوسط'
      });
    } catch (error) {
      console.error('Error submitting professor request:', error);
      toast({
        title: 'خطأ في الإرسال',
        description: 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg"
          className="bg-gradient-primary hover:opacity-90 text-white shadow-large text-lg px-8 py-6 h-auto"
        >
          <UserPlus className="w-5 h-5 ml-2" />
          طلب إضافة دكتور
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            طلب إضافة دكتور جديد
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم الدكتور *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="د. أحمد محمد"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="name_en">الاسم بالإنجليزية</Label>
              <Input
                id="name_en"
                value={formData.name_en}
                onChange={(e) => setFormData(prev => ({ ...prev, name_en: e.target.value }))}
                placeholder="Dr. Ahmed Mohammed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>اللقب العلمي</Label>
              <Select value={formData.title} onValueChange={(value) => setFormData(prev => ({ ...prev, title: value }))}>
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
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="ahmed@university.edu.sa"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>الجامعة *</Label>
            <Select value={formData.university_id} onValueChange={(value) => setFormData(prev => ({ ...prev, university_id: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="اختر الجامعة" />
              </SelectTrigger>
              <SelectContent>
                {universities.map((university) => (
                  <SelectItem key={university.id} value={university.id}>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      {university.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>الكلية *</Label>
              <Select 
                value={formData.college_id} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, college_id: value }))}
                disabled={!formData.university_id}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الكلية" />
                </SelectTrigger>
                <SelectContent>
                  {colleges.map((college) => (
                    <SelectItem key={college.id} value={college.id}>
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        {college.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>القسم *</Label>
              <Select 
                value={formData.department_id} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, department_id: value }))}
                disabled={!formData.college_id}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر القسم" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((department) => (
                    <SelectItem key={department.id} value={department.id}>
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        {department.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="office">رقم المكتب</Label>
              <Input
                id="office"
                value={formData.office}
                onChange={(e) => setFormData(prev => ({ ...prev, office: e.target.value }))}
                placeholder="A123"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="office_hours">ساعات المكتب</Label>
              <Input
                id="office_hours"
                value={formData.office_hours}
                onChange={(e) => setFormData(prev => ({ ...prev, office_hours: e.target.value }))}
                placeholder="الأحد-الثلاثاء 10-12 ص"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subjects">المواد التي يدرسها</Label>
            <Input
              id="subjects"
              value={formData.subjects}
              onChange={(e) => setFormData(prev => ({ ...prev, subjects: e.target.value }))}
              placeholder="رياضيات 1, إحصاء, جبر خطي (افصل بفاصلة)"
            />
          </div>

          <div className="space-y-2">
            <Label>مستوى الصعوبة</Label>
            <Select value={formData.difficulty_level} onValueChange={(value) => setFormData(prev => ({ ...prev, difficulty_level: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="سهل">سهل</SelectItem>
                <SelectItem value="متوسط">متوسط</SelectItem>
                <SelectItem value="صعب">صعب</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">نبذة عن الدكتور</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
              placeholder="نبذة مختصرة عن الدكتور وتخصصه..."
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
              disabled={isSubmitting}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};