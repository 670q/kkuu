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
  FileText
} from 'lucide-react';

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
}

interface Department {
  id: string;
  name: string;
  college_id: string;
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

interface Summary {
  id: string;
  title: string;
  file_url: string;
  department_id: string;
  created_at: string;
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

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [universities, setUniversities] = useState<University[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [pendingRatings, setPendingRatings] = useState<Rating[]>([]);
  
  // Form states
  const [universityForm, setUniversityForm] = useState({
    name: '', city: '', students_count: 0, professors_count: 0
  });
  const [professorForm, setProfessorForm] = useState({
    name: '', title: 'دكتور', university_id: '', college_id: '', department_id: '', subjects: '', bio: ''
  });
  const [summaryForm, setSummaryForm] = useState({
    title: '', university_id: '', college_id: '', department_id: '', file: null as File | null
  });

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
        .order('ranking');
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
          <p className="text-muted-foreground">إدارة الجامعات والدكاترة والتقييمات والملخصات</p>
        </div>

        <Tabs defaultValue="universities" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="universities" className="flex items-center gap-2">
              <University className="h-4 w-4" />
              الجامعات
            </TabsTrigger>
            <TabsTrigger value="professors" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              الدكاترة
            </TabsTrigger>
            <TabsTrigger value="summaries" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              الملخصات
            </TabsTrigger>
            <TabsTrigger value="ratings" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              التقييمات
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              الإحصائيات
            </TabsTrigger>
          </TabsList>

          <TabsContent value="universities" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  إضافة جامعة جديدة
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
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
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {universities.map((university) => (
                <Card key={university.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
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
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>الطلاب: {university.students_count.toLocaleString()}</div>
                      <div>الأساتذة: {university.professors_count}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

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
                  <div className="space-y-2">
                    <Label>القسم</Label>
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
                    placeholder="نبذة مختصرة عن ��لدكتور"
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
                    <CardTitle className="text-lg">{professor.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{professor.title}</p>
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

          <TabsContent value="summaries" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  رفع ملخص جديد
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-6 border-2 border-dashed border-muted-foreground/25 rounded-lg">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">ميزة رفع الملخصات ستكون متاحة قريباً</p>
                  <p className="text-sm text-muted-foreground">
                    سيتم إضافة إمكانية رفع وإدارة الملخصات حسب التخصص والجامعة
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ratings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>التقييمات المعلقة ({pendingRatings.length})</CardTitle>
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

          <TabsContent value="stats">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">إجمالي الجامعات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{universities.length}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">إجمالي الدكاترة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{professors.length}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">التقييمات المعلقة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{pendingRatings.length}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">إجمالي الطلاب</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {universities.reduce((sum, uni) => sum + uni.students_count, 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;