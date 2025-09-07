import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Upload, FileText, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface ProfessorImportProps {
  universities: Array<{ id: string; name: string }>;
  colleges: Array<{ id: string; name: string; university_id: string }>;
  departments: Array<{ id: string; name: string; college_id: string }>;
  onImportSuccess: () => void;
}

interface ParsedProfessor {
  name: string;
  title: string;
  subjects: string[];
  email?: string;
  office?: string;
  bio?: string;
}

const ProfessorImport = ({ universities, colleges, departments, onImportSuccess }: ProfessorImportProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [selectedUniversity, setSelectedUniversity] = useState('');
  const [selectedCollege, setSelectedCollege] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedProfessors, setParsedProfessors] = useState<ParsedProfessor[]>([]);
  const [importResults, setImportResults] = useState<{ success: number; failed: number }>({ success: 0, failed: 0 });
  const { toast } = useToast();

  const filteredColleges = colleges.filter(college => college.university_id === selectedUniversity);
  const filteredDepartments = departments.filter(dept => dept.college_id === selectedCollege);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel',
        'text/plain'
      ];
      
      if (allowedTypes.includes(selectedFile.type)) {
        setFile(selectedFile);
        setParsedProfessors([]);
        setImportResults({ success: 0, failed: 0 });
      } else {
        toast({
          title: 'نوع ملف غير مدعوم',
          description: 'يرجى اختيار ملف PDF أو Word أو Excel أو Text',
          variant: 'destructive'
        });
      }
    }
  };

  const parseFileContent = async (fileContent: string): Promise<ParsedProfessor[]> => {
    const professors: ParsedProfessor[] = [];
    const lines = fileContent.split('\n').filter(line => line.trim());

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine || trimmedLine.length < 3) continue;

      // البحث عن أنماط مختلفة لبيانات الأساتذة
      const professorMatch = trimmedLine.match(/(?:د\.?|دكتور|أستاذ|prof|dr)\.?\s*([^،,\n]+)/i);
      
      if (professorMatch) {
        const name = professorMatch[1].trim();
        const title = trimmedLine.includes('أستاذ') ? 'أستاذ' : 'دكتور';
        
        // استخراج المواد من النص
        const subjects: string[] = [];
        const subjectPatterns = [
          /(?:يدرس|يعلم|متخصص في|expert in|teaches)\s*([^،,\n.]+)/gi,
          /(?:مادة|subject|course)\s*:?\s*([^،,\n.]+)/gi
        ];
        
        subjectPatterns.forEach(pattern => {
          let match;
          while ((match = pattern.exec(trimmedLine)) !== null) {
            subjects.push(match[1].trim());
          }
        });

        // استخراج الإيميل
        const emailMatch = trimmedLine.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
        const email = emailMatch ? emailMatch[1] : undefined;

        // استخراج المكتب
        const officeMatch = trimmedLine.match(/(?:مكتب|office)\s*:?\s*([^،,\n.]+)/i);
        const office = officeMatch ? officeMatch[1].trim() : undefined;

        professors.push({
          name,
          title,
          subjects: subjects.length > 0 ? subjects : ['غير محدد'],
          email,
          office,
          bio: trimmedLine.length > 50 ? trimmedLine.substring(0, 200) + '...' : trimmedLine
        });
      }
    }

    return professors;
  };

  const processFile = async () => {
    if (!file || !selectedDepartment) {
      toast({
        title: 'بيانات ناقصة',
        description: 'يرجى اختيار الملف والقسم',
        variant: 'destructive'
      });
      return;
    }

    setIsProcessing(true);
    try {
      const fileText = await file.text();
      const parsed = await parseFileContent(fileText);
      
      if (parsed.length === 0) {
        toast({
          title: 'لم يتم العثور على بيانات أساتذة',
          description: 'تأكد من أن الملف يحتوي على أسماء الأساتذة بالتنسيق الصحيح',
          variant: 'destructive'
        });
      } else {
        setParsedProfessors(parsed);
        toast({
          title: 'تم تحليل الملف بنجاح',
          description: `تم العثور على ${parsed.length} أستاذ`,
        });
      }
    } catch (error) {
      toast({
        title: 'خطأ في تحليل الملف',
        description: 'حدث خطأ أثناء قراءة الملف',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const importProfessors = async () => {
    if (parsedProfessors.length === 0 || !selectedDepartment) return;

    setIsProcessing(true);
    let successCount = 0;
    let failedCount = 0;

    for (const professor of parsedProfessors) {
      try {
        const { error } = await supabase
          .from('professors')
          .insert([{
            name: professor.name,
            title: professor.title,
            department_id: selectedDepartment,
            subjects: professor.subjects,
            email: professor.email,
            office: professor.office,
            bio: professor.bio
          }]);

        if (error) {
          failedCount++;
          console.error('Error inserting professor:', error);
        } else {
          successCount++;
        }
      } catch (error) {
        failedCount++;
        console.error('Error inserting professor:', error);
      }
    }

    setImportResults({ success: successCount, failed: failedCount });
    
    if (successCount > 0) {
      toast({
        title: 'تم استيراد الأساتذة',
        description: `تم استيراد ${successCount} أستاذ بنجاح${failedCount > 0 ? ` وفشل في ${failedCount}` : ''}`,
      });
      onImportSuccess();
      setParsedProfessors([]);
      setFile(null);
    } else {
      toast({
        title: 'فشل في الاستيراد',
        description: 'لم يتم استيراد أي أستاذ',
        variant: 'destructive'
      });
    }

    setIsProcessing(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5" />
          استيراد الأساتذة من ملف
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="university">الجامعة</Label>
            <Select value={selectedUniversity} onValueChange={setSelectedUniversity}>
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

          <div>
            <Label htmlFor="college">الكلية</Label>
            <Select value={selectedCollege} onValueChange={setSelectedCollege} disabled={!selectedUniversity}>
              <SelectTrigger>
                <SelectValue placeholder="اختر الكلية" />
              </SelectTrigger>
              <SelectContent>
                {filteredColleges.map((college) => (
                  <SelectItem key={college.id} value={college.id}>
                    {college.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="department">القسم</Label>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment} disabled={!selectedCollege}>
              <SelectTrigger>
                <SelectValue placeholder="اختر القسم" />
              </SelectTrigger>
              <SelectContent>
                {filteredDepartments.map((department) => (
                  <SelectItem key={department.id} value={department.id}>
                    {department.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="file-upload">رفع الملف</Label>
          <Input
            id="file-upload"
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.docx,.doc,.xlsx,.xls,.txt"
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-1">
            يدعم النظام ملفات PDF, Word, Excel, Text
          </p>
        </div>

        {file && (
          <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
            <FileText className="w-4 h-4" />
            <span className="text-sm">{file.name}</span>
            <Button 
              size="sm" 
              onClick={processFile} 
              disabled={isProcessing || !selectedDepartment}
            >
              {isProcessing ? 'جاري التحليل...' : 'تحليل الملف'}
            </Button>
          </div>
        )}

        {parsedProfessors.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Users className="w-5 h-5" />
                الأساتذة المستخرجون ({parsedProfessors.length})
              </h3>
              <Button onClick={importProfessors} disabled={isProcessing}>
                {isProcessing ? 'جاري الاستيراد...' : 'استيراد الكل'}
              </Button>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-2">
              {parsedProfessors.map((professor, index) => (
                <div key={index} className="p-3 border rounded-lg">
                  <div className="font-medium">{professor.title} {professor.name}</div>
                  <div className="text-sm text-muted-foreground">
                    المواد: {professor.subjects.join(', ')}
                  </div>
                  {professor.email && (
                    <div className="text-sm text-muted-foreground">
                      الإيميل: {professor.email}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {importResults.success > 0 && (
          <div className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg">
            <CheckCircle className="w-4 h-4" />
            <span>تم استيراد {importResults.success} أستاذ بنجاح</span>
            {importResults.failed > 0 && (
              <span className="text-yellow-600">• فشل في {importResults.failed}</span>
            )}
          </div>
        )}

        <div className="p-4 bg-blue-50 text-blue-700 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5" />
            <div className="text-sm">
              <strong>نصائح لتحسين نتائج الاستيراد:</strong>
              <ul className="mt-2 space-y-1">
                <li>• تأكد من أن أسماء الأساتذة تبدأ بـ "د." أو "دكتور" أو "أستاذ"</li>
                <li>• اذكر المواد التي يدرسها كل أستاذ</li>
                <li>• أضف عناوين البريد الإلكتروني إن أمكن</li>
                <li>• استخدم فواصل واضحة بين بيانات كل أستاذ</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfessorImport;