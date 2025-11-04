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

interface GeneralDepartment {
  id: string;
  name: string;
  general_college_id: string;
}

interface GeneralCollege {
  id: string;
  name: string;
}

interface University {
  id: string;
  name: string;
}

export const ProfessorRequestDialog = () => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [universities, setUniversities] = useState<University[]>([]);
  const [generalColleges, setGeneralColleges] = useState<GeneralCollege[]>([]);
  const [generalDepartments, setGeneralDepartments] = useState<GeneralDepartment[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    subjects: '',
    university_id: '',
    general_college_id: '',
    general_department_id: '',
    difficulty_level: 'متوسط'
  });
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadUniversities();
    loadGeneralColleges();
  }, []);

  useEffect(() => {
    if (formData.general_college_id) {
      loadGeneralDepartments(formData.general_college_id);
      setFormData(prev => ({ ...prev, general_department_id: '' }));
    }
  }, [formData.general_college_id]);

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

  const loadGeneralColleges = async () => {
    try {
      const { data, error } = await supabase
        .from('general_colleges')
        .select('id, name')
        .order('name');
      
      if (error) throw error;
      setGeneralColleges(data || []);
    } catch (error) {
      console.error('Error loading general colleges:', error);
    }
  };

  const loadGeneralDepartments = async (generalCollegeId: string) => {
    try {
      const { data, error } = await supabase
        .from('general_departments')
        .select('id, name, general_college_id')
        .eq('general_college_id', generalCollegeId)
        .order('name');
      
      if (error) throw error;
      setGeneralDepartments(data || []);
    } catch (error) {
      console.error('Error loading general departments:', error);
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

    if (!formData.name || !formData.university_id || !formData.general_college_id || !formData.general_department_id || !formData.subjects) {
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

      // Get college_id and department_id from university-specific tables
      const { data: collegeData } = await supabase
        .from('colleges')
        .select('id')
        .eq('university_id', formData.university_id)
        .limit(1)
        .maybeSingle();

      const college_id = collegeData?.id || formData.general_college_id;

      const { data: departmentData } = await supabase
        .from('departments')
        .select('id')
        .eq('college_id', college_id)
        .limit(1)
        .maybeSingle();

      const department_id = departmentData?.id || formData.general_department_id;

      const { error } = await supabase
        .from('professor_requests')
        .insert([{
          name: formData.name,
          subjects: subjectsArray,
          university_id: formData.university_id,
          college_id: college_id,
          department_id: department_id,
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
        subjects: '',
        university_id: '',
        general_college_id: '',
        general_department_id: '',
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
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            طلب إضافة دكتور جديد
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* اسم الدكتور */}
          <div className="space-y-2">
            <Label htmlFor="name">اسم الدكتور *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="د. أحمد محمد"
              required
              className="text-lg"
            />
          </div>

          {/* الجامعة */}
          <div className="space-y-2">
            <Label>الجامعة *</Label>
            <Select value={formData.university_id} onValueChange={(value) => setFormData(prev => ({ ...prev, university_id: value }))}>
              <SelectTrigger className="bg-background">
                <SelectValue placeholder="اختر الجامعة" />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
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

          {/* الكلية والقسم */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>الكلية *</Label>
              <Select 
                value={formData.general_college_id} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, general_college_id: value }))}
              >
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="اختر الكلية" />
                </SelectTrigger>
                <SelectContent className="bg-background border z-[100] max-h-[300px]">
                  {generalColleges.map((college) => (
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
                value={formData.general_department_id} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, general_department_id: value }))}
                disabled={!formData.general_college_id}
              >
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="اختر القسم" />
                </SelectTrigger>
                <SelectContent className="bg-background border z-[100] max-h-[300px]">
                  {generalDepartments.map((department) => (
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

          {/* المواد */}
          <div className="space-y-2">
            <Label htmlFor="subjects">المواد التي يدرسها *</Label>
            <Input
              id="subjects"
              value={formData.subjects}
              onChange={(e) => setFormData(prev => ({ ...prev, subjects: e.target.value }))}
              placeholder="رياضيات 1, إحصاء, جبر خطي (افصل بفاصلة)"
              required
            />
            <p className="text-xs text-muted-foreground">يمكنك إدخال أكثر من مادة مفصولة بفاصلة</p>
          </div>

          {/* مستوى الصعوبة */}
          <div className="space-y-2">
            <Label>التقييم / مستوى الصعوبة *</Label>
            <Select value={formData.difficulty_level} onValueChange={(value) => setFormData(prev => ({ ...prev, difficulty_level: value }))}>
              <SelectTrigger className="bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-background z-50">
                <SelectItem value="سهل">سهل ⭐⭐⭐</SelectItem>
                <SelectItem value="متوسط">متوسط ⭐⭐</SelectItem>
                <SelectItem value="صعب">صعب ⭐</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-4">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="flex-1 bg-gradient-primary hover:opacity-90"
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