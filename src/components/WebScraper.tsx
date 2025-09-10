import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Globe, Search, Download, CheckCircle, AlertTriangle, ExternalLink, Brain, Users, GraduationCap, Key, Filter, Zap, DollarSign, Globe2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

interface ScrapedUniversity {
  name: string;
  name_en?: string;
  city: string;
  region?: string;
  website?: string;
  logo_url?: string;
  students_count?: number;
  professors_count?: number;
  ranking?: number;
}

interface ScrapedProfessor {
  name: string;
  name_en?: string;
  title: string;
  email?: string;
  office?: string;
  office_hours?: string;
  bio?: string;
  subjects: string[];
  university: string;
  college: string;
  department: string;
  difficulty_level?: string;
}

interface AIModel {
  id: string;
  name: string;
  provider: string;
  pricing: {
    prompt: number;
    completion: number;
  };
  context_length: number;
  modalities: string[];
  is_free?: boolean;
  has_internet_access?: boolean;
}

interface WebScraperProps {
  onImportSuccess: () => void;
}

const WebScraper = ({ onImportSuccess }: WebScraperProps) => {
  const [url, setUrl] = useState('');
  const [extractionType, setExtractionType] = useState<'universities' | 'professors'>('universities');
  const [useAI, setUseAI] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scrapedData, setScrapedData] = useState<(ScrapedUniversity | ScrapedProfessor)[]>([]);
  const [selectedData, setSelectedData] = useState<boolean[]>([]);
  const [importResults, setImportResults] = useState<{ success: number; failed: number }>({ success: 0, failed: 0 });
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('anthropic/claude-3.5-haiku');
  const [availableModels, setAvailableModels] = useState<AIModel[]>([]);
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [showInternetOnly, setShowInternetOnly] = useState(false);
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const { toast } = useToast();

  // Load available models from OpenRouter
  useEffect(() => {
    const loadModels = async () => {
      setIsLoadingModels(true);
      try {
        // Simulated model data (in a real app, this would come from OpenRouter API)
        const models: AIModel[] = [
          {
            id: 'anthropic/claude-3.5-haiku',
            name: 'Claude 3.5 Haiku',
            provider: 'Anthropic',
            pricing: { prompt: 0.25, completion: 1.25 },
            context_length: 200000,
            modalities: ['text'],
            is_free: false,
            has_internet_access: false
          },
          {
            id: 'google/gemini-flash-1.5',
            name: 'Gemini Flash 1.5',
            provider: 'Google',
            pricing: { prompt: 0.075, completion: 0.3 },
            context_length: 1000000,
            modalities: ['text', 'image'],
            is_free: false,
            has_internet_access: true
          },
          {
            id: 'meta-llama/llama-3.2-3b-instruct:free',
            name: 'Llama 3.2 3B Instruct',
            provider: 'Meta',
            pricing: { prompt: 0, completion: 0 },
            context_length: 131072,
            modalities: ['text'],
            is_free: true,
            has_internet_access: false
          },
          {
            id: 'openai/gpt-4o-mini',
            name: 'GPT-4o Mini',
            provider: 'OpenAI',
            pricing: { prompt: 0.15, completion: 0.6 },
            context_length: 128000,
            modalities: ['text', 'image'],
            is_free: false,
            has_internet_access: false
          },
          {
            id: 'perplexity/llama-3.1-sonar-large-128k-online',
            name: 'Llama 3.1 Sonar Large (Online)',
            provider: 'Perplexity',
            pricing: { prompt: 1, completion: 1 },
            context_length: 127072,
            modalities: ['text'],
            is_free: false,
            has_internet_access: true
          },
          {
            id: 'qwen/qwen-2.5-7b-instruct:free',
            name: 'Qwen 2.5 7B Instruct',
            provider: 'Alibaba',
            pricing: { prompt: 0, completion: 0 },
            context_length: 32768,
            modalities: ['text'],
            is_free: true,
            has_internet_access: false
          }
        ];
        setAvailableModels(models);
      } catch (error) {
        console.error('Error loading models:', error);
      } finally {
        setIsLoadingModels(false);
      }
    };

    loadModels();
  }, []);

  const validateUrl = (urlString: string): boolean => {
    try {
      new URL(urlString);
      return true;
    } catch {
      return false;
    }
  };

  const filteredModels = availableModels.filter(model => {
    if (showFreeOnly && !model.is_free) return false;
    if (showInternetOnly && !model.has_internet_access) return false;
    return true;
  });

  const extractDataWithAI = async (htmlContent: string): Promise<(ScrapedUniversity | ScrapedProfessor)[]> => {
    try {
      const { data, error } = await supabase.functions.invoke('ai-data-processor', {
        body: { 
          text: htmlContent,
          type: extractionType === 'universities' ? 'extract_universities' : 'extract_professors',
          model: selectedModel
        }
      });

      if (error) throw error;
      if (!data.success) throw new Error(data.error);

      return data.data || [];
    } catch (error) {
      console.error('AI extraction error:', error);
      throw new Error('فشل في معالجة البيانات بالذكاء الاصطناعي');
    }
  };

  const extractUniversityData = (html: string): ScrapedUniversity[] => {
    const universities: ScrapedUniversity[] = [];
    
    // إنشاء parser للـ HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // البحث عن أنماط مختلفة لبيانات الجامعات
    const universityPatterns = [
      // جداول الجامعات
      'table tr',
      // قوائم الجامعات
      'ul li, ol li',
      // بطاقات الجامعات
      '.university, .college, .institution',
      // عناصر تحتوي على كلمات مفتاحية
      '[class*="university"], [class*="college"], [id*="university"], [id*="college"]'
    ];

    universityPatterns.forEach(pattern => {
      const elements = doc.querySelectorAll(pattern);
      
      elements.forEach(element => {
        const text = element.textContent?.trim() || '';
        
        // البحث عن أسماء الجامعات
        const universityMatch = text.match(/(?:جامعة|university|college|كلية)\s+([^،,\n]+)/gi);
        
        if (universityMatch) {
          universityMatch.forEach(match => {
            const name = match.trim();
            
            // استخراج المدينة
            const cityMatch = text.match(/(?:في|at|located in|المدينة|city)\s*:?\s*([^،,\n]+)/i);
            const city = cityMatch ? cityMatch[1].trim() : 'غير محدد';
            
            // استخراج المنطقة
            const regionMatch = text.match(/(?:المنطقة|region|province|منطقة)\s*:?\s*([^،,\n]+)/i);
            const region = regionMatch ? regionMatch[1].trim() : undefined;
            
            // استخراج الموقع الإلكتروني
            const websiteMatch = text.match(/(https?:\/\/[^\s]+)/);
            const website = websiteMatch ? websiteMatch[1] : undefined;
            
            // استخراج عدد الطلاب
            const studentsMatch = text.match(/(?:طالب|students?)\s*:?\s*([0-9,]+)/i);
            const students_count = studentsMatch ? parseInt(studentsMatch[1].replace(/,/g, '')) : undefined;
            
            // استخراج عدد الأساتذة
            const professorsMatch = text.match(/(?:أستاذ|professors?|faculty)\s*:?\s*([0-9,]+)/i);
            const professors_count = professorsMatch ? parseInt(professorsMatch[1].replace(/,/g, '')) : undefined;
            
            // استخراج الترتيب
            const rankingMatch = text.match(/(?:ترتيب|rank|ranking)\s*:?\s*([0-9]+)/i);
            const ranking = rankingMatch ? parseInt(rankingMatch[1]) : undefined;
            
            // البحث عن الشعار
            const logoImg = element.querySelector('img');
            const logo_url = logoImg?.src || undefined;
            
            if (name.length > 3) {
              universities.push({
                name,
                city,
                region,
                website,
                logo_url,
                students_count,
                professors_count,
                ranking
              });
            }
          });
        }
      });
    });

    // إزالة المكررات
    const uniqueUniversities = universities.filter((university, index, arr) => 
      arr.findIndex(u => u.name.toLowerCase() === university.name.toLowerCase()) === index
    );

    return uniqueUniversities.slice(0, 20); // حد أقصى 20 جامعة
  };

  const extractProfessorData = (html: string): ScrapedProfessor[] => {
    const professors: ScrapedProfessor[] = [];
    
    // إنشاء parser للـ HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // البحث عن أنماط مختلفة لبيانات الأساتذة
    const professorPatterns = [
      'table tr',
      '.professor, .faculty, .staff',
      '[class*="professor"], [class*="faculty"], [id*="professor"], [id*="faculty"]',
      'ul li, ol li'
    ];

    professorPatterns.forEach(pattern => {
      const elements = doc.querySelectorAll(pattern);
      
      elements.forEach(element => {
        const text = element.textContent?.trim() || '';
        
        // البحث عن أسماء الأساتذة
        const professorMatch = text.match(/(?:دكتور|أستاذ|د\.|prof|dr)\s*\.?\s*([^،,\n]+)/gi);
        
        if (professorMatch) {
          professorMatch.forEach(match => {
            const nameMatch = match.match(/(?:دكتور|أستاذ|د\.|prof|dr)\s*\.?\s*([^،,\n]+)/i);
            if (!nameMatch) return;
            
            const name = nameMatch[1].trim();
            
            // استخراج اللقب العلمي
            const title = match.includes('أستاذ') ? 'أستاذ' : 'دكتور';
            
            // استخراج البريد الإلكتروني
            const emailMatch = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
            const email = emailMatch ? emailMatch[1] : undefined;
            
            // استخراج المواد
            const subjectsMatch = text.match(/(?:مادة|مقرر|course|subject)\s*:?\s*([^،,\n]+)/gi);
            const subjects = subjectsMatch ? subjectsMatch.map(s => s.replace(/(?:مادة|مقرر|course|subject)\s*:?\s*/gi, '').trim()) : [];
            
            if (name.length > 2) {
              professors.push({
                name,
                title,
                email,
                subjects,
                university: 'غير محدد',
                college: 'غير محدد',
                department: 'غير محدد'
              });
            }
          });
        }
      });
    });

    // إزالة المكررات
    const uniqueProfessors = professors.filter((professor, index, arr) => 
      arr.findIndex(p => p.name.toLowerCase() === professor.name.toLowerCase()) === index
    );

    return uniqueProfessors.slice(0, 15); // حد أقصى 15 أستاذ
  };

  const scrapeWebsite = async () => {
    if (!url || !validateUrl(url)) {
      toast({
        title: 'رابط غير صحيح',
        description: 'يرجى إدخال رابط صحيح',
        variant: 'destructive'
      });
      return;
    }

    setIsProcessing(true);
    setScrapedData([]);
    
    try {
      // استخدام proxy مجاني لتجاوز CORS
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
      
      const response = await fetch(proxyUrl);
      if (!response.ok) {
        throw new Error('فشل في جلب البيانات من الموقع');
      }
      
      const data = await response.json();
      const htmlContent = data.contents;
      
      if (!htmlContent) {
        throw new Error('لم يتم العثور على محتوى في الصفحة');
      }
      
      let extractedData;
      
      if (useAI) {
        // استخدام الذكاء الاصطناعي لاستخراج البيانات
        extractedData = await extractDataWithAI(htmlContent);
      } else {
        // استخدام الاستخراج التقليدي
        if (extractionType === 'universities') {
          extractedData = extractUniversityData(htmlContent);
        } else {
          extractedData = extractProfessorData(htmlContent);
        }
      }
      
      if (extractedData.length === 0) {
        const dataType = extractionType === 'universities' ? 'جامعات' : 'أساتذة';
        toast({
          title: `لم يتم العثور على بيانات ${dataType}`,
          description: `تأكد من أن الرابط يحتوي على معلومات ${dataType}`,
          variant: 'destructive'
        });
      } else {
        setScrapedData(extractedData);
        setSelectedData(new Array(extractedData.length).fill(true));
        const dataType = extractionType === 'universities' ? 'جامعة' : 'أستاذ';
        toast({
          title: 'تم استخراج البيانات بنجاح',
          description: `تم العثور على ${extractedData.length} ${dataType}`,
        });
      }
    } catch (error) {
      console.error('Scraping error:', error);
      toast({
        title: 'خطأ في استخراج البيانات',
        description: 'تأكد من أن الرابط صحيح ويمكن الوصول إليه',
        variant: 'destructive'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleSelection = (index: number) => {
    setSelectedData(prev => {
      const newSelection = [...prev];
      newSelection[index] = !newSelection[index];
      return newSelection;
    });
  };

  const selectAll = () => {
    setSelectedData(new Array(scrapedData.length).fill(true));
  };

  const deselectAll = () => {
    setSelectedData(new Array(scrapedData.length).fill(false));
  };

  const importSelectedData = async () => {
    const selectedItems = scrapedData.filter((_, index) => selectedData[index]);
    
    if (selectedItems.length === 0) {
      const dataType = extractionType === 'universities' ? 'جامعات' : 'أساتذة';
      toast({
        title: `لا توجد ${dataType} مختارة`,
        description: `يرجى اختيار ${extractionType === 'universities' ? 'جامعة' : 'أستاذ'} واحد على الأقل`,
        variant: 'destructive'
      });
      return;
    }

    setIsProcessing(true);
    let successCount = 0;
    let failedCount = 0;

    for (const item of selectedItems) {
      try {
        if (extractionType === 'universities') {
          const university = item as ScrapedUniversity;
          const { error } = await supabase
            .from('universities')
            .insert([{
              name: university.name,
              name_en: university.name_en,
              city: university.city,
              region: university.region,
              website: university.website,
              logo_url: university.logo_url,
              students_count: university.students_count || 0,
              professors_count: university.professors_count || 0,
              ranking: university.ranking
            }]);

          if (error) {
            failedCount++;
            console.error('Error inserting university:', error);
          } else {
            successCount++;
          }
        } else {
          const professor = item as ScrapedProfessor;
          
          // البحث عن الجامعة والكلية والقسم أو إنشاؤهم
          let universityId, collegeId, departmentId;
          
          // البحث عن الجامعة
          let { data: universityData, error: universityError } = await supabase
            .from('universities')
            .select('id')
            .eq('name', professor.university)
            .maybeSingle();
          
          if (!universityData && !universityError) {
            const { data: newUni, error: createUniError } = await supabase
              .from('universities')
              .insert({ name: professor.university, city: 'غير محدد' })
              .select('id')
              .single();
            
            if (createUniError) throw createUniError;
            universityId = newUni.id;
          } else {
            universityId = universityData?.id;
          }
          
          // البحث عن الكلية أو إنشاؤها
          let { data: collegeData, error: collegeError } = await supabase
            .from('colleges')
            .select('id')
            .eq('name', professor.college)
            .eq('university_id', universityId)
            .maybeSingle();
          
          if (!collegeData && !collegeError) {
            const { data: newCollege, error: createCollegeError } = await supabase
              .from('colleges')
              .insert({ name: professor.college, university_id: universityId })
              .select('id')
              .single();
            
            if (createCollegeError) throw createCollegeError;
            collegeId = newCollege.id;
          } else {
            collegeId = collegeData?.id;
          }
          
          // البحث عن القسم أو إنشاؤه
          let { data: deptData, error: deptError } = await supabase
            .from('departments')
            .select('id')
            .eq('name', professor.department)
            .eq('college_id', collegeId)
            .maybeSingle();
          
          if (!deptData && !deptError) {
            const { data: newDept, error: createDeptError } = await supabase
              .from('departments')
              .insert({ name: professor.department, college_id: collegeId })
              .select('id')
              .single();
            
            if (createDeptError) throw createDeptError;
            departmentId = newDept.id;
          } else {
            departmentId = deptData?.id;
          }

          // إدراج الأستاذ
          const { error: profError } = await supabase
            .from('professors')
            .insert([{
              name: professor.name,
              name_en: professor.name_en,
              title: professor.title,
              email: professor.email,
              office: professor.office,
              office_hours: professor.office_hours,
              bio: professor.bio,
              subjects: professor.subjects,
              difficulty_level: professor.difficulty_level || 'متوسط',
              department_id: departmentId
            }]);

          if (profError) {
            failedCount++;
            console.error('Error inserting professor:', profError);
          } else {
            successCount++;
          }
        }
      } catch (error) {
        failedCount++;
        console.error('Error inserting item:', error);
      }
    }

    setImportResults({ success: successCount, failed: failedCount });
    
    if (successCount > 0) {
      const dataType = extractionType === 'universities' ? 'الجامعات' : 'الأساتذة';
      const singleType = extractionType === 'universities' ? 'جامعة' : 'أستاذ';
      toast({
        title: `تم استيراد ${dataType}`,
        description: `تم استيراد ${successCount} ${singleType} بنجاح${failedCount > 0 ? ` وفشل في ${failedCount}` : ''}`,
      });
      onImportSuccess();
      setScrapedData([]);
      setUrl('');
    } else {
      toast({
        title: 'فشل في الاستيراد',
        description: `لم يتم استيراد أي ${extractionType === 'universities' ? 'جامعة' : 'أستاذ'}`,
        variant: 'destructive'
      });
    }

    setIsProcessing(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="w-5 h-5" />
          استخراج البيانات من الويب - مدعوم بـ OpenRouter
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* API Key Management */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-900">إدارة مفتاح OpenRouter API</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowApiKeyInput(!showApiKeyInput)}
            >
              {showApiKeyInput ? 'إخفاء' : 'إدارة المفتاح'}
            </Button>
          </div>
          
          {showApiKeyInput && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="api-key">مفتاح OpenRouter API</Label>
                <Input
                  id="api-key"
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                />
                <p className="text-xs text-blue-600">
                  احصل على مفتاح API مجاني من <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer" className="underline">OpenRouter</a>
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>نوع البيانات</Label>
            <Select value={extractionType} onValueChange={(value: 'universities' | 'professors') => setExtractionType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="universities">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    الجامعات
                  </div>
                </SelectItem>
                <SelectItem value="professors">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    الأساتذة والدكاترة
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label>طريقة الاستخراج</Label>
            <Select value={useAI ? 'ai' : 'traditional'} onValueChange={(value) => setUseAI(value === 'ai')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="traditional">
                  <div className="flex items-center gap-2">
                    <Search className="w-4 h-4" />
                    تقليدي (أسرع)
                  </div>
                </SelectItem>
                <SelectItem value="ai">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4" />
                    ذكاء اصطناعي (أدق)
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* AI Model Selection */}
        {useAI && (
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <Brain className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">إعدادات نموذج الذكاء الاصطناعي</span>
            </div>
            
            {/* Model Filters */}
            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Switch
                  id="free-models"
                  checked={showFreeOnly}
                  onCheckedChange={setShowFreeOnly}
                />
                <Label htmlFor="free-models" className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  النماذج المجانية فقط
                </Label>
              </div>
              
              <div className="flex items-center gap-2">
                <Switch
                  id="internet-models"
                  checked={showInternetOnly}
                  onCheckedChange={setShowInternetOnly}
                />
                <Label htmlFor="internet-models" className="flex items-center gap-1">
                  <Globe2 className="w-4 h-4" />
                  النماذج القادرة على الوصول للإنترنت
                </Label>
              </div>
            </div>

            {/* Model Selection */}
            <div className="space-y-2">
              <Label>اختر نموذج الذكاء الاصطناعي</Label>
              <Select value={selectedModel} onValueChange={setSelectedModel} disabled={isLoadingModels}>
                <SelectTrigger>
                  <SelectValue placeholder={isLoadingModels ? "جاري تحميل النماذج..." : "اختر نموذجاً"} />
                </SelectTrigger>
                <SelectContent>
                  {filteredModels.map((model) => (
                    <SelectItem key={model.id} value={model.id}>
                      <div className="flex items-center justify-between w-full">
                        <div className="flex flex-col items-start">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{model.name}</span>
                            <Badge variant="outline" className="text-xs">
                              {model.provider}
                            </Badge>
                            {model.is_free && (
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                                <DollarSign className="w-3 h-3 mr-1" />
                                مجاني
                              </Badge>
                            )}
                            {model.has_internet_access && (
                              <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                                <Globe2 className="w-3 h-3 mr-1" />
                                إنترنت
                              </Badge>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            السياق: {model.context_length.toLocaleString()} • 
                            {!model.is_free && ` السعر: $${model.pricing.prompt}/$${model.pricing.completion}`}
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {filteredModels.length === 0 && (
                <p className="text-sm text-amber-600">لا توجد نماذج تطابق المرشحات المحددة</p>
              )}
            </div>

            {/* Selected Model Details */}
            {selectedModel && (
              <div className="p-3 bg-white/60 rounded border">
                {(() => {
                  const model = availableModels.find(m => m.id === selectedModel);
                  if (!model) return null;
                  return (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-600" />
                        <span className="font-medium">{model.name}</span>
                        <Badge variant="outline">{model.provider}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        طول السياق: {model.context_length.toLocaleString()} رمز • 
                        الوسائط: {model.modalities.join(', ')} • 
                        {model.is_free ? 'مجاني' : `$${model.pricing.prompt}/$${model.pricing.completion}`}
                        {model.has_internet_access && ' • يدعم الوصول للإنترنت'}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="url">رابط الموقع</Label>
          <div className="flex gap-2">
            <Input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={extractionType === 'universities' ? "https://example.com/universities" : "https://example.com/professors"}
              className="flex-1"
            />
            <Button 
              onClick={scrapeWebsite} 
              disabled={isProcessing || !url}
              className="px-6"
            >
              {isProcessing ? 'جاري الاستخراج...' : 'استخراج'}
              <Search className="w-4 h-4 mr-2" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            أدخل رابط صفحة تحتوي على قائمة بـ{extractionType === 'universities' ? 'الجامعات' : 'الأساتذة'} أو معلومات عنها
          </p>
        </div>

        {scrapedData.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {extractionType === 'universities' ? 'الجامعات' : 'الأساتذة'} المستخرجة ({scrapedData.length})
              </h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={selectAll}>
                  اختيار الكل
                </Button>
                <Button variant="outline" size="sm" onClick={deselectAll}>
                  إلغاء الكل
                </Button>
                <Button 
                  onClick={importSelectedData} 
                  disabled={isProcessing || !selectedData.some(Boolean)}
                  size="sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  {isProcessing ? 'جاري الاستيراد...' : 'استيراد المختار'}
                </Button>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto space-y-3">
              {scrapedData.map((item, index) => (
                <div key={index} className={`p-4 border rounded-lg ${selectedData[index] ? 'bg-blue-50 border-blue-200' : ''}`}>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedData[index]}
                      onChange={() => toggleSelection(index)}
                      className="mt-1"
                    />
                    
                    <div className="flex-1 space-y-2">
                      <div className="font-medium text-lg">{item.name}</div>
                      
                      {extractionType === 'universities' ? (
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div>المدينة: {(item as ScrapedUniversity).city}</div>
                          {(item as ScrapedUniversity).region && <div>المنطقة: {(item as ScrapedUniversity).region}</div>}
                          {(item as ScrapedUniversity).students_count && <div>عدد الطلاب: {(item as ScrapedUniversity).students_count.toLocaleString()}</div>}
                          {(item as ScrapedUniversity).professors_count && <div>عدد الأساتذة: {(item as ScrapedUniversity).professors_count.toLocaleString()}</div>}
                          {(item as ScrapedUniversity).ranking && <div>الترتيب: {(item as ScrapedUniversity).ranking}</div>}
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                          <div>اللقب: {(item as ScrapedProfessor).title}</div>
                          <div>الجامعة: {(item as ScrapedProfessor).university}</div>
                          <div>الكلية: {(item as ScrapedProfessor).college}</div>
                          <div>القسم: {(item as ScrapedProfessor).department}</div>
                          {(item as ScrapedProfessor).email && <div>البريد: {(item as ScrapedProfessor).email}</div>}
                          {(item as ScrapedProfessor).difficulty_level && <div>الصعوبة: {(item as ScrapedProfessor).difficulty_level}</div>}
                        </div>
                      )}
                      
                      {extractionType === 'universities' && (item as ScrapedUniversity).website && (
                        <div className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4" />
                          <a href={(item as ScrapedUniversity).website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                            {(item as ScrapedUniversity).website}
                          </a>
                        </div>
                      )}
                      
                      {extractionType === 'professors' && (item as ScrapedProfessor).subjects.length > 0 && (
                        <div>
                          <span className="text-sm font-medium">المواد: </span>
                          <span className="text-sm">{(item as ScrapedProfessor).subjects.join(', ')}</span>
                        </div>
                      )}
                    </div>
                    
                    {extractionType === 'universities' && (item as ScrapedUniversity).logo_url && (
                      <img 
                        src={(item as ScrapedUniversity).logo_url} 
                        alt={`شعار ${item.name}`}
                        className="w-12 h-12 object-contain rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {importResults.success > 0 && (
          <div className="flex items-center gap-2 p-3 bg-green-50 text-green-700 rounded-lg">
            <CheckCircle className="w-4 h-4" />
            <span>تم استيراد {importResults.success} {extractionType === 'universities' ? 'جامعة' : 'أستاذ'} بنجاح</span>
            {importResults.failed > 0 && (
              <span className="text-yellow-600">• فشل في {importResults.failed}</span>
            )}
          </div>
        )}

        <div className="p-4 bg-amber-50 text-amber-700 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 mt-0.5" />
            <div className="text-sm">
              <strong>ملاحظات مهمة:</strong>
              <ul className="mt-2 space-y-1">
                <li>• تأكد من أن الموقع يحتوي على معلومات {extractionType === 'universities' ? 'الجامعات' : 'الأساتذة'} بتنسيق واضح</li>
                <li>• استخدم OpenRouter للحصول على نتائج أدق من نماذج ذكاء اصطناعي متعددة</li>
                <li>• النماذج المجانية متاحة للاستخدام المحدود والاختبار</li>
                <li>• النماذج القادرة على الوصول للإنترنت تستطيع جلب معلومات حديثة</li>
                <li>• بعض المواقع قد تمنع الاستخراج المباشر لأسباب أمنية</li>
                <li>• راجع البيانات المستخرجة قبل الاستيراد للتأكد من صحتها</li>
                <li>• {extractionType === 'universities' ? 'يتم استخراج حد أقصى 20 جامعة' : 'يتم استخراج حد أقصى 15 أستاذ'} في كل عملية</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WebScraper;