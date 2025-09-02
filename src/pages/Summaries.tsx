import { ArrowRight, BookOpen, Download, Search, Filter, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Summaries = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const summaries = [
    {
      id: 1,
      title: 'ملخص مقرر الرياضيات 101',
      description: 'ملخص شامل لمقرر الرياضيات الأساسية يغطي جميع المواضيع المهمة',
      category: 'رياضيات',
      author: 'أحمد محمد',
      rating: 4.8,
      downloads: 1250,
      pages: 45,
      university: 'جامعة الملك سعود',
      semester: 'الفصل الأول 2024'
    },
    {
      id: 2,
      title: 'مراجعة فيزياء عامة',
      description: 'مراجعة مكثفة لمقرر الفيزياء العامة مع أمثلة وتطبيقات عملية',
      category: 'فيزياء',
      author: 'فاطمة أحمد',
      rating: 4.6,
      downloads: 980,
      pages: 62,
      university: 'جامعة الملك عبدالعزيز',
      semester: 'الفصل الثاني 2024'
    },
    {
      id: 3,
      title: 'ملخص الكيمياء التحليلية',
      description: 'ملخص مفصل للكيمياء التحليلية مع التفاعلات والمعادلات المهمة',
      category: 'كيمياء',
      author: 'محمد علي',
      rating: 4.9,
      downloads: 756,
      pages: 38,
      university: 'جامعة الملك فهد',
      semester: 'الفصل الأول 2024'
    },
    {
      id: 4,
      title: 'دليل البرمجة بلغة Python',
      description: 'دليل شامل لتعلم البرمجة بلغة Python من الأساسيات إلى المتقدم',
      category: 'حاسوب',
      author: 'سارة خالد',
      rating: 4.7,
      downloads: 2100,
      pages: 89,
      university: 'جامعة الملك سعود',
      semester: 'الفصل الثاني 2024'
    },
    {
      id: 5,
      title: 'أساسيات إدارة الأعمال',
      description: 'ملخص لمبادئ إدارة الأعمال والتسويق والإدارة المالية',
      category: 'إدارة',
      author: 'خالد أحمد',
      rating: 4.5,
      downloads: 634,
      pages: 52,
      university: 'جامعة الأميرة نورا',
      semester: 'الفصل الأول 2024'
    },
    {
      id: 6,
      title: 'مقدمة في علم النفس',
      description: 'ملخص شامل لمقرر علم النفس العام والنظريات الأساسية',
      category: 'علم النفس',
      author: 'نور محمد',
      rating: 4.4,
      downloads: 445,
      pages: 41,
      university: 'جامعة الملك عبدالعزيز',
      semester: 'الفصل الثاني 2024'
    }
  ];

  const categories = ['all', 'رياضيات', 'فيزياء', 'كيمياء', 'حاسوب', 'إدارة', 'علم النفس'];

  const filteredSummaries = summaries.filter(summary => {
    const matchesSearch = summary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         summary.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || summary.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="البحث في الملخصات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="w-4 h-4 ml-2" />
              <SelectValue placeholder="اختر التخصص" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع التخصصات</SelectItem>
              {categories.slice(1).map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            تم العثور على {filteredSummaries.length} ملخص
          </p>
        </div>

        {/* Summaries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredSummaries.map((summary) => (
            <Card key={summary.id} className="h-full hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary">{summary.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{summary.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-lg">{summary.title}</CardTitle>
                <CardDescription>{summary.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>المؤلف:</span>
                    <span>{summary.author}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الجامعة:</span>
                    <span>{summary.university}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الفصل الدراسي:</span>
                    <span>{summary.semester}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>عدد الصفحات:</span>
                    <span>{summary.pages} صفحة</span>
                  </div>
                  <div className="flex justify-between">
                    <span>التحميلات:</span>
                    <span>{summary.downloads.toLocaleString('ar')}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <BookOpen className="w-4 h-4 ml-2" />
                    معاينة
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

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
          <Button size="lg">
            رفع ملخص جديد
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Summaries;