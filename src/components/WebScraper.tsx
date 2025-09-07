import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { Globe, Search, Download, CheckCircle, AlertTriangle, ExternalLink } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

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

interface WebScraperProps {
  onImportSuccess: () => void;
}

const WebScraper = ({ onImportSuccess }: WebScraperProps) => {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [scrapedData, setScrapedData] = useState<ScrapedUniversity[]>([]);
  const [selectedData, setSelectedData] = useState<boolean[]>([]);
  const [importResults, setImportResults] = useState<{ success: number; failed: number }>({ success: 0, failed: 0 });
  const { toast } = useToast();

  const validateUrl = (urlString: string): boolean => {
    try {
      new URL(urlString);
      return true;
    } catch {
      return false;
    }
  };

  const extractUniversityData = (html: string, sourceUrl: string): ScrapedUniversity[] => {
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
      
      const extractedData = extractUniversityData(htmlContent, url);
      
      if (extractedData.length === 0) {
        toast({
          title: 'لم يتم العثور على بيانات جامعات',
          description: 'تأكد من أن الرابط يحتوي على معلومات الجامعات',
          variant: 'destructive'
        });
      } else {
        setScrapedData(extractedData);
        setSelectedData(new Array(extractedData.length).fill(true));
        toast({
          title: 'تم استخراج البيانات بنجاح',
          description: `تم العثور على ${extractedData.length} جامعة`,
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
    const selectedUniversities = scrapedData.filter((_, index) => selectedData[index]);
    
    if (selectedUniversities.length === 0) {
      toast({
        title: 'لا توجد جامعات مختارة',
        description: 'يرجى اختيار جامعة واحدة على الأقل',
        variant: 'destructive'
      });
      return;
    }

    setIsProcessing(true);
    let successCount = 0;
    let failedCount = 0;

    for (const university of selectedUniversities) {
      try {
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
      } catch (error) {
        failedCount++;
        console.error('Error inserting university:', error);
      }
    }

    setImportResults({ success: successCount, failed: failedCount });
    
    if (successCount > 0) {
      toast({
        title: 'تم استيراد الجامعات',
        description: `تم استيراد ${successCount} جامعة بنجاح${failedCount > 0 ? ` وفشل في ${failedCount}` : ''}`,
      });
      onImportSuccess();
      setScrapedData([]);
      setUrl('');
    } else {
      toast({
        title: 'فشل في الاستيراد',
        description: 'لم يتم استيراد أي جامعة',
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
          استخراج بيانات الجامعات من الويب
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="url">رابط الموقع</Label>
          <div className="flex gap-2">
            <Input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/universities"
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
            أدخل رابط صفحة تحتوي على قائمة بالجامعات أو معلومات عنها
          </p>
        </div>

        {scrapedData.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                الجامعات المستخرجة ({scrapedData.length})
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
              {scrapedData.map((university, index) => (
                <div key={index} className={`p-4 border rounded-lg ${selectedData[index] ? 'bg-blue-50 border-blue-200' : ''}`}>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedData[index]}
                      onChange={() => toggleSelection(index)}
                      className="mt-1"
                    />
                    
                    <div className="flex-1 space-y-2">
                      <div className="font-medium text-lg">{university.name}</div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                        <div>المدينة: {university.city}</div>
                        {university.region && <div>المنطقة: {university.region}</div>}
                        {university.students_count && <div>عدد الطلاب: {university.students_count.toLocaleString()}</div>}
                        {university.professors_count && <div>عدد الأساتذة: {university.professors_count.toLocaleString()}</div>}
                        {university.ranking && <div>الترتيب: {university.ranking}</div>}
                      </div>
                      
                      {university.website && (
                        <div className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4" />
                          <a href={university.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm">
                            {university.website}
                          </a>
                        </div>
                      )}
                    </div>
                    
                    {university.logo_url && (
                      <img 
                        src={university.logo_url} 
                        alt={`شعار ${university.name}`}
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
            <span>تم استيراد {importResults.success} جامعة بنجاح</span>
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
                <li>• تأكد من أن الموقع يحتوي على معلومات الجامعات بتنسيق واضح</li>
                <li>• بعض المواقع قد تمنع الاستخراج المباشر لأسباب أمنية</li>
                <li>• راجع البيانات المستخرجة قبل الاستيراد للتأكد من صحتها</li>
                <li>• يتم استخراج حد أقصى 20 جامعة في كل عملية</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WebScraper;