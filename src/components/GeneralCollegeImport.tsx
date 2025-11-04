import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Plus, Loader2, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface GeneralCollege {
  id: string;
  name: string;
  name_en?: string;
}

interface GeneralDepartment {
  id: string;
  name: string;
  general_college_id: string;
}

const GeneralCollegeImport = () => {
  const [collegeName, setCollegeName] = useState('');
  const [collegeNameEn, setCollegeNameEn] = useState('');
  const [departments, setDepartments] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generalColleges, setGeneralColleges] = useState<GeneralCollege[]>([]);
  const [generalDepartments, setGeneralDepartments] = useState<GeneralDepartment[]>([]);
  const [openColleges, setOpenColleges] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchGeneralColleges();
    fetchGeneralDepartments();
  }, []);

  const fetchGeneralColleges = async () => {
    const { data, error } = await supabase
      .from('general_colleges')
      .select('*')
      .order('name');
    
    if (!error && data) {
      setGeneralColleges(data);
    }
  };

  const fetchGeneralDepartments = async () => {
    const { data, error } = await supabase
      .from('general_departments')
      .select('*')
      .order('name');
    
    if (!error && data) {
      setGeneralDepartments(data);
    }
  };

  const handleImport = async () => {
    if (!collegeName.trim()) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال اسم الكلية",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      // إضافة الكلية العامة
      const { data: college, error: collegeError } = await supabase
        .from('general_colleges')
        .insert({
          name: collegeName.trim(),
          name_en: collegeNameEn.trim() || null
        })
        .select()
        .single();

      if (collegeError) {
        console.error('Error inserting college:', collegeError);
        toast({
          title: "خطأ في إضافة الكلية",
          description: collegeError.message,
          variant: "destructive"
        });
        setIsProcessing(false);
        return;
      }

      // إضافة التخصصات إذا كانت موجودة
      let departmentCount = 0;
      if (departments.trim()) {
        const departmentList = departments
          .split('\n')
          .map(d => d.trim())
          .filter(d => d);

        for (const deptName of departmentList) {
          const { error: deptError } = await supabase
            .from('general_departments')
            .insert({
              name: deptName,
              general_college_id: college.id
            });

          if (deptError) {
            console.error('Error inserting department:', deptError);
          } else {
            departmentCount++;
          }
        }
      }

      toast({
        title: "تم الإضافة بنجاح",
        description: `تم إضافة الكلية ${collegeName} ${departmentCount > 0 ? `مع ${departmentCount} تخصص` : ''}`
      });

      // إعادة تعيين النموذج
      setCollegeName('');
      setCollegeNameEn('');
      setDepartments('');
      
      // تحديث القوائم
      fetchGeneralColleges();
      fetchGeneralDepartments();
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إضافة البيانات",
        variant: "destructive"
      });
    }

    setIsProcessing(false);
  };

  const deleteCollege = async (collegeId: string, collegeName: string) => {
    if (!confirm(`هل أنت متأكد من حذف كلية ${collegeName}؟ سيتم حذف جميع التخصصات المرتبطة بها أيضاً.`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('general_colleges')
        .delete()
        .eq('id', collegeId);

      if (error) throw error;

      toast({
        title: "تم الحذف بنجاح",
        description: `تم حذف كلية ${collegeName}`
      });

      fetchGeneralColleges();
      fetchGeneralDepartments();
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حذف الكلية",
        variant: "destructive"
      });
    }
  };

  const deleteDepartment = async (departmentId: string, departmentName: string) => {
    if (!confirm(`هل أنت متأكد من حذف تخصص ${departmentName}؟`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from('general_departments')
        .delete()
        .eq('id', departmentId);

      if (error) throw error;

      toast({
        title: "تم الحذف بنجاح",
        description: `تم حذف تخصص ${departmentName}`
      });

      fetchGeneralDepartments();
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حذف التخصص",
        variant: "destructive"
      });
    }
  };

  const toggleCollege = (collegeId: string) => {
    setOpenColleges(prev => ({ ...prev, [collegeId]: !prev[collegeId] }));
  };

  return (
    <>
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="h-5 w-5" />
          إضافة كلية وتخصصات عامة (لكل الجامعات)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="college-name">اسم الكلية (بالعربي) *</Label>
          <Input
            id="college-name"
            value={collegeName}
            onChange={(e) => setCollegeName(e.target.value)}
            placeholder="مثال: كلية الهندسة"
            disabled={isProcessing}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="college-name-en">اسم الكلية (بالإنجليزي)</Label>
          <Input
            id="college-name-en"
            value={collegeNameEn}
            onChange={(e) => setCollegeNameEn(e.target.value)}
            placeholder="College of Engineering"
            disabled={isProcessing}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="departments">التخصصات (كل تخصص في سطر)</Label>
          <Textarea
            id="departments"
            value={departments}
            onChange={(e) => setDepartments(e.target.value)}
            placeholder="هندسة برمجيات&#10;هندسة حاسب&#10;هندسة مدنية"
            rows={6}
            disabled={isProcessing}
            className="mt-2 font-sans"
          />
          <p className="text-sm text-muted-foreground mt-2">
            اكتب كل تخصص في سطر منفصل
          </p>
        </div>

        <Button 
          onClick={handleImport} 
          disabled={isProcessing || !collegeName.trim()}
          className="w-full"
        >
          {isProcessing ? (
            <>
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
              جاري الإضافة...
            </>
          ) : (
            <>
              <Plus className="ml-2 h-4 w-4" />
              إضافة الكلية والتخصصات
            </>
          )}
        </Button>

        <div className="bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <strong>ملاحظة:</strong> الكليات والتخصصات العامة ستكون متاحة لجميع الجامعات
          </p>
        </div>
      </CardContent>
    </Card>

    {/* قائمة الكليات والتخصصات العامة */}
    <Card>
      <CardHeader>
        <CardTitle>الكليات والتخصصات العامة الحالية</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {generalColleges.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">لا توجد كليات عامة</p>
          ) : (
            generalColleges.map((college) => {
              const collegeDepartments = generalDepartments.filter(
                d => d.general_college_id === college.id
              );
              const isOpen = openColleges[college.id] || false;

              return (
                <Collapsible key={college.id} open={isOpen} onOpenChange={() => toggleCollege(college.id)}>
                  <div className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1">
                        <CollapsibleTrigger asChild>
                          <Button variant="ghost" size="sm" className="p-0 h-auto">
                            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </Button>
                        </CollapsibleTrigger>
                        <span className="font-medium">{college.name}</span>
                        {college.name_en && (
                          <span className="text-sm text-muted-foreground">({college.name_en})</span>
                        )}
                        <span className="text-xs text-muted-foreground">
                          ({collegeDepartments.length} تخصص)
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteCollege(college.id, college.name)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <CollapsibleContent className="mt-2">
                      {collegeDepartments.length > 0 ? (
                        <div className="space-y-1 mr-6">
                          {collegeDepartments.map((dept) => (
                            <div key={dept.id} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                              <span className="text-sm">{dept.name}</span>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteDepartment(dept.id, dept.name)}
                                className="text-destructive hover:text-destructive h-auto p-1"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground mr-6">لا توجد تخصصات</p>
                      )}
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
    </>
  );
};

export default GeneralCollegeImport;
