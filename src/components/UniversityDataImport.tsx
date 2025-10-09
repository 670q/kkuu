import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Upload, Loader2 } from 'lucide-react';

interface UniversityData {
  name: string;
  city: string;
  colleges: {
    name: string;
    departments?: string[];
  }[];
}

const UniversityDataImport = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedData, setParsedData] = useState<UniversityData[]>([]);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const validTypes = [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'text/plain'
      ];
      
      if (validTypes.includes(file.type)) {
        setSelectedFile(file);
        setParsedData([]);
      } else {
        toast({
          title: "نوع ملف غير مدعوم",
          description: "يرجى اختيار ملف Word أو نص",
          variant: "destructive"
        });
      }
    }
  };

  const parseTextContent = (text: string): UniversityData[] => {
    const universities: UniversityData[] = [];
    const lines = text.split('\n');
    
    let currentUniversity: UniversityData | null = null;
    let currentCategory = '';
    
    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Skip empty lines
      if (!trimmedLine) continue;
      
      // Check if it's a university line
      if (trimmedLine.match(/^\d+\.\s*جامعة/) || trimmedLine.includes('جامعة')) {
        if (currentUniversity) {
          universities.push(currentUniversity);
        }
        
        const universityMatch = trimmedLine.match(/جامعة\s+(.+?)(?:\s*\((.+?)\)|$)/);
        if (universityMatch) {
          const name = `جامعة ${universityMatch[1].trim()}`;
          const city = universityMatch[2]?.trim() || 'غير محدد';
          
          currentUniversity = {
            name,
            city,
            colleges: []
          };
        }
      }
      // Check if it's a category heading
      else if (trimmedLine.match(/^#+\s*(.+)/)) {
        const categoryMatch = trimmedLine.match(/^#+\s*(.+)/);
        if (categoryMatch) {
          currentCategory = categoryMatch[1].trim();
        }
      }
      // Check if it's a college/department line
      else if (trimmedLine.startsWith('-') && currentUniversity) {
        const collegeName = trimmedLine.replace(/^-\s*/, '').trim();
        if (collegeName && !collegeName.includes('الكليات:')) {
          currentUniversity.colleges.push({
            name: collegeName,
            departments: []
          });
        }
      }
      // Check for inline colleges format: "الكليات: ..."
      else if (trimmedLine.includes('الكليات:') && currentUniversity) {
        const collegesText = trimmedLine.split('الكليات:')[1];
        const colleges = collegesText.split('،').map(c => c.trim()).filter(c => c);
        
        colleges.forEach(collegeName => {
          if (collegeName) {
            currentUniversity!.colleges.push({
              name: collegeName,
              departments: []
            });
          }
        });
      }
    }
    
    if (currentUniversity) {
      universities.push(currentUniversity);
    }
    
    return universities;
  };

  const processFile = async () => {
    if (!selectedFile) {
      toast({
        title: "لم يتم اختيار ملف",
        description: "يرجى اختيار ملف أولاً",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      const text = await selectedFile.text();
      const universities = parseTextContent(text);
      
      if (universities.length === 0) {
        toast({
          title: "لم يتم العثور على بيانات",
          description: "تأكد من أن الملف يحتوي على بيانات الجامعات بالتنسيق الصحيح",
          variant: "destructive"
        });
        setIsProcessing(false);
        return;
      }
      
      setParsedData(universities);
      toast({
        title: "تم تحليل الملف بنجاح",
        description: `تم العثور على ${universities.length} جامعة`
      });
    } catch (error) {
      console.error('Error processing file:', error);
      toast({
        title: "خطأ في معالجة الملف",
        description: "حدث خطأ أثناء قراءة الملف",
        variant: "destructive"
      });
    }
    
    setIsProcessing(false);
  };

  const importData = async () => {
    if (parsedData.length === 0) {
      toast({
        title: "لا توجد بيانات للاستيراد",
        description: "يرجى معالجة ملف أولاً",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    let importedUniversities = 0;
    let importedColleges = 0;

    try {
      for (const universityData of parsedData) {
        // Insert university
        const { data: university, error: uniError } = await supabase
          .from('universities')
          .insert({
            name: universityData.name,
            city: universityData.city,
            students_count: 0,
            professors_count: 0
          })
          .select()
          .single();

        if (uniError) {
          console.error('Error inserting university:', uniError);
          continue;
        }

        importedUniversities++;

        // Insert colleges
        for (const college of universityData.colleges) {
          const { error: collegeError } = await supabase
            .from('colleges')
            .insert({
              name: college.name,
              university_id: university.id
            });

          if (collegeError) {
            console.error('Error inserting college:', collegeError);
          } else {
            importedColleges++;
          }
        }
      }

      toast({
        title: "تم الاستيراد بنجاح",
        description: `تم استيراد ${importedUniversities} جامعة و ${importedColleges} كلية`
      });

      setParsedData([]);
      setSelectedFile(null);
      
      // Reload the page to show new data
      window.location.reload();
    } catch (error) {
      console.error('Error importing data:', error);
      toast({
        title: "خطأ في الاستيراد",
        description: "حدث خطأ أثناء استيراد البيانات",
        variant: "destructive"
      });
    }

    setIsProcessing(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          استيراد بيانات الجامعات من ملف
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="file-upload">اختر ملف Word أو نص</Label>
          <Input
            id="file-upload"
            type="file"
            accept=".doc,.docx,.txt"
            onChange={handleFileChange}
            disabled={isProcessing}
            className="mt-2"
          />
          <p className="text-sm text-muted-foreground mt-2">
            الملفات المدعومة: Word (.doc, .docx) أو نص (.txt)
          </p>
        </div>

        {selectedFile && (
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-sm">
              <strong>الملف المختار:</strong> {selectedFile.name}
            </p>
          </div>
        )}

        {selectedFile && parsedData.length === 0 && (
          <Button 
            onClick={processFile} 
            disabled={isProcessing}
            className="w-full"
          >
            {isProcessing ? (
              <>
                <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                جاري المعالجة...
              </>
            ) : (
              'معالجة الملف'
            )}
          </Button>
        )}

        {parsedData.length > 0 && (
          <>
            <div className="border rounded-lg p-4 max-h-96 overflow-y-auto">
              <h3 className="font-semibold mb-3">البيانات المحللة:</h3>
              <div className="space-y-4">
                {parsedData.map((uni, idx) => (
                  <div key={idx} className="border-b pb-3 last:border-b-0">
                    <p className="font-medium">{uni.name} - {uni.city}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      الكليات ({uni.colleges.length}):
                    </p>
                    <ul className="text-sm list-disc list-inside mr-4">
                      {uni.colleges.slice(0, 5).map((college, cIdx) => (
                        <li key={cIdx}>{college.name}</li>
                      ))}
                      {uni.colleges.length > 5 && (
                        <li className="text-muted-foreground">
                          و {uni.colleges.length - 5} كلية أخرى...
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <Button 
              onClick={importData} 
              disabled={isProcessing}
              className="w-full"
              variant="default"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                  جاري الاستيراد...
                </>
              ) : (
                `استيراد ${parsedData.length} جامعة إلى قاعدة البيانات`
              )}
            </Button>
          </>
        )}

        <div className="bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg">
          <p className="text-sm text-blue-900 dark:text-blue-100">
            <strong>ملاحظة:</strong> يجب أن يكون الملف بالتنسيق التالي:
          </p>
          <ul className="text-sm text-blue-800 dark:text-blue-200 list-disc list-inside mr-4 mt-2">
            <li>جامعة [الاسم] ([المدينة])</li>
            <li>- كلية [الاسم]</li>
            <li>أو: الكليات: [اسم1]، [اسم2]، [اسم3]</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default UniversityDataImport;
