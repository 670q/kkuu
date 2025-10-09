import { ArrowRight, BookOpen, Download, Search, Filter, Star, ExternalLink, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SummaryUploadDialog from '@/components/SummaryUploadDialog';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

interface Summary {
  id: string;
  title: string;
  description?: string;
  subject?: string;
  file_url?: string;
  file_name?: string;
  link_url?: string;
  is_approved: boolean;
  created_at: string;
  universities?: { name: string };
  colleges?: { name: string };
  departments?: { name: string };
}

interface Profile {
  is_admin: boolean;
}

const Summaries = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedUniversity, setSelectedUniversity] = useState('all');
  const [selectedCollege, setSelectedCollege] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchSummaries();
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single();
      
      if (profile?.is_admin) {
        setIsAdmin(true);
      }
    }
  };

  const fetchSummaries = async () => {
    try {
      const { data, error } = await supabase
        .from('summaries')
        .select(`
          *,
          universities (name),
          colleges (name),
          departments (name)
        `)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSummaries(data || []);
    } catch (error) {
      console.error('Error fetching summaries:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!isAdmin) return;
    
    try {
      const { error } = await supabase
        .from('summaries')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setSummaries(prev => prev.filter(s => s.id !== id));
      toast({
        title: "تم حذف الملخص بنجاح",
        description: "تم حذف الملخص من النظام"
      });
    } catch (error) {
      toast({
        title: "خطأ في حذف الملخص",
        description: "حدث خطأ أثناء حذف الملخص",
        variant: "destructive"
      });
    }
  };

  const handleDownload = async (fileUrl: string, fileName: string) => {
    try {
      // Extract the file path from the full URL
      const urlParts = fileUrl.split('/summaries/');
      if (urlParts.length < 2) {
        throw new Error('Invalid file URL');
      }
      const filePath = urlParts[1];

      // Get a signed URL with download option
      const { data, error } = await supabase.storage
        .from('summaries')
        .createSignedUrl(filePath, 60, {
          download: fileName || true
        });

      if (error) throw error;

      // Download the file using the signed URL
      const link = document.createElement('a');
      link.href = data.signedUrl;
      link.download = fileName || 'file';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "جاري التحميل",
        description: "تم بدء تحميل الملف"
      });
    } catch (error) {
      console.error('Error downloading file:', error);
      toast({
        title: "خطأ في التحميل",
        description: "حدث خطأ أثناء تحميل الملف",
        variant: "destructive"
      });
    }
  };

  const getUniqueSubjects = () => {
    const subjects = summaries.map(s => s.subject).filter(Boolean);
    return ['all', ...Array.from(new Set(subjects))];
  };

  const getUniqueUniversities = () => {
    const universities = summaries.map(s => s.universities?.name).filter(Boolean);
    return ['all', ...Array.from(new Set(universities))];
  };

  const getUniqueColleges = () => {
    const colleges = summaries
      .filter(s => selectedUniversity === 'all' || s.universities?.name === selectedUniversity)
      .map(s => s.colleges?.name)
      .filter(Boolean);
    return ['all', ...Array.from(new Set(colleges))];
  };

  const getUniqueDepartments = () => {
    const departments = summaries
      .filter(s => 
        (selectedUniversity === 'all' || s.universities?.name === selectedUniversity) &&
        (selectedCollege === 'all' || s.colleges?.name === selectedCollege)
      )
      .map(s => s.departments?.name)
      .filter(Boolean);
    return ['all', ...Array.from(new Set(departments))];
  };

  const filteredSummaries = summaries.filter(summary => {
    const searchTerm = searchQuery.toLowerCase();
    const matchesSearch = 
      summary.title.toLowerCase().includes(searchTerm) ||
      summary.description?.toLowerCase().includes(searchTerm) ||
      summary.subject?.toLowerCase().includes(searchTerm);
    
    const matchesCategory = selectedCategory === 'all' || summary.subject === selectedCategory;
    const matchesUniversity = selectedUniversity === 'all' || summary.universities?.name === selectedUniversity;
    const matchesCollege = selectedCollege === 'all' || summary.colleges?.name === selectedCollege;
    const matchesDepartment = selectedDepartment === 'all' || summary.departments?.name === selectedDepartment;
    
    return matchesSearch && matchesCategory && matchesUniversity && matchesCollege && matchesDepartment;
  });

  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowRight className="w-4 h-4" />
              العودة للرئيسية
            </Button>
          </Link>
        </div>

        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            الملخصات والمراجع الأكاديمية
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            مكتبة شاملة من الملخصات والمراجع الأكاديمية المفيدة لمختلف التخصصات والمواد الدراسية
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="البحث في الملخصات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Select value={selectedUniversity} onValueChange={(value) => {
              setSelectedUniversity(value);
              setSelectedCollege('all');
              setSelectedDepartment('all');
            }}>
              <SelectTrigger>
                <Filter className="w-4 h-4 ml-2" />
                <SelectValue placeholder="اختر الجامعة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الجامعات</SelectItem>
                {getUniqueUniversities().slice(1).map((university) => (
                  <SelectItem key={university} value={university!}>
                    {university}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCollege} onValueChange={(value) => {
              setSelectedCollege(value);
              setSelectedDepartment('all');
            }}>
              <SelectTrigger>
                <Filter className="w-4 h-4 ml-2" />
                <SelectValue placeholder="اختر الكلية" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الكليات</SelectItem>
                {getUniqueColleges().slice(1).map((college) => (
                  <SelectItem key={college} value={college!}>
                    {college}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger>
                <Filter className="w-4 h-4 ml-2" />
                <SelectValue placeholder="اختر القسم" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الأقسام</SelectItem>
                {getUniqueDepartments().slice(1).map((department) => (
                  <SelectItem key={department} value={department!}>
                    {department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <Filter className="w-4 h-4 ml-2" />
                <SelectValue placeholder="اختر المادة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع المواد</SelectItem>
                {getUniqueSubjects().slice(1).map((subject) => (
                  <SelectItem key={subject} value={subject!}>
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            تم العثور على {filteredSummaries.length} ملخص
          </p>
        </div>

        {/* Summaries Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg">جاري تحميل الملخصات...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredSummaries.map((summary) => (
              <Card key={summary.id} className="h-full hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{summary.subject || 'غير محدد'}</Badge>
                    {isAdmin && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(summary.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <CardTitle className="text-lg">{summary.title}</CardTitle>
                  <CardDescription>{summary.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>الجامعة:</span>
                      <span>{summary.universities?.name || 'غير محدد'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>الكلية:</span>
                      <span>{summary.colleges?.name || 'غير محدد'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>القسم:</span>
                      <span>{summary.departments?.name || 'غير محدد'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>تاريخ الرفع:</span>
                      <span>{new Date(summary.created_at).toLocaleDateString('ar')}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {summary.link_url ? (
                      <Button className="flex-1" asChild>
                        <a href={summary.link_url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 ml-2" />
                          فتح الرابط
                        </a>
                      </Button>
                    ) : summary.file_url ? (
                      <Button 
                        className="flex-1"
                        onClick={() => handleDownload(summary.file_url!, summary.file_name || summary.title)}
                      >
                        <Download className="w-4 h-4 ml-2" />
                        تحميل
                      </Button>
                    ) : (
                      <Button className="flex-1" disabled>
                        <BookOpen className="w-4 h-4 ml-2" />
                        غير متاح
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredSummaries.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">لا توجد ملخصات مطابقة</h3>
            <p className="text-muted-foreground mb-4">
              جرب تعديل البحث أو اختيار تخصص مختلف
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedUniversity('all');
                setSelectedCollege('all');
                setSelectedDepartment('all');
              }}
            >
              مسح الفلاتر
            </Button>
          </div>
        )}

        {/* Upload Section */}
        <div className="text-center mt-16 p-8 bg-card rounded-lg border">
          <h2 className="text-2xl font-bold mb-4">هل لديك ملخص مفيد؟</h2>
          <p className="text-muted-foreground mb-6">
            شارك ملخصاتك مع المجتمع الطلابي وساعد الآخرين على النجاح
          </p>
          <SummaryUploadDialog onSubmitSuccess={fetchSummaries} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Summaries;