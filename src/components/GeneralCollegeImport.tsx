import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Plus, Loader2 } from 'lucide-react';

const GeneralCollegeImport = () => {
  const [collegeName, setCollegeName] = useState('');
  const [collegeNameEn, setCollegeNameEn] = useState('');
  const [departments, setDepartments] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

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

  return (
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
  );
};

export default GeneralCollegeImport;
