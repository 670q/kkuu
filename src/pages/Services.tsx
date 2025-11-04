import { ArrowRight, Calculator, Users, BookOpen, Award, FileText, HeadphonesIcon, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  contact_number: string;
}

const Services = () => {
  const [customServices, setCustomServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCustomServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const defaultServices = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: 'تقييم الدكاترة',
      description: 'تقييم شامل للدكاترة من الطلاب السابقين مع تفاصيل المواد ومستوى الصعوبة',
      link: '/professors',
      features: ['تقييمات حقيقية من الطلاب', 'معدل التقييم العام', 'نسبة الطلاب الذين سيأخذون المقرر مرة أخرى']
    },
    {
      icon: <Calculator className="w-8 h-8 text-primary" />,
      title: 'حساب المعدل التراكمي',
      description: 'أداة سهلة وسريعة لحساب المعدل التراكمي (GPA) بدقة عالية',
      link: '/#gpa',
      features: ['حساب دقيق للمعدل', 'دعم أنظمة التقدير المختلفة', 'حفظ البيانات محلياً']
    },
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: 'دليل الجامعات',
      description: 'معلومات شاملة عن الجامعات السعودية وتخصصاتها وبرامجها الأكاديمية',
      link: '/#universities',
      features: ['قاعدة بيانات شاملة للجامعات', 'معلومات التخصصات', 'إحصائيات الطلاب والدكاترة']
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: 'الإنجازات الأكاديمية',
      description: 'تتبع إنجازاتك الأكاديمية والجوائز والشهادات التي حصلت عليها',
      link: '#',
      features: ['تتبع الإنجازات', 'إحصائيات الأداء', 'مشاركة النجاحات']
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: 'الملخصات والمراجع',
      description: 'مكتبة ملخصات ومراجع أكاديمية مفيدة لمختلف التخصصات والمواد',
      link: '/summaries',
      features: ['ملخصات للمواد المختلفة', 'مراجع أكاديمية موثقة', 'مشاركة من الطلاب']
    },
    {
      icon: <HeadphonesIcon className="w-8 h-8 text-primary" />,
      title: 'الدعم الأكاديمي',
      description: 'استشارات وإرشاد أكاديمي من خبراء ومختصين في التعليم العالي',
      link: '#',
      features: ['استشارات مجانية', 'إرشاد أكاديمي', 'خطط دراسية مخصصة']
    }
  ];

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
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            خدماتنا الأكاديمية
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            مجموعة شاملة من الخدمات المصممة لدعم رحلتك الأكاديمية وتحقيق أهدافك التعليمية
          </p>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-lg">جاري تحميل الخدمات...</div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {defaultServices.map((service, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  {service.icon}
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                {service.link !== '#' ? (
                  <Link to={service.link}>
                    <Button className="w-full">
                      استخدم الخدمة
                    </Button>
                  </Link>
                ) : (
                  <Button className="w-full" disabled>
                    قريباً
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Custom Services from Database */}
        {customServices.length > 0 && (
          <>
            <div className="mb-6 mt-12">
              <h2 className="text-2xl font-bold">خدمات إضافية</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customServices.map((service) => (
                <Card key={service.id} className="h-full hover:shadow-lg transition-shadow duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <DollarSign className="w-8 h-8 text-primary" />
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 mb-6">
                      {service.price > 0 && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">السعر:</span>
                          <span className="text-lg font-bold text-primary">{service.price} ريال</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">رقم التواصل:</span>
                        <a href={`tel:${service.contact_number}`} className="text-primary hover:underline">
                          {service.contact_number}
                        </a>
                      </div>
                    </div>
                    <Button className="w-full" asChild>
                      <a href={`tel:${service.contact_number}`}>
                        تواصل الآن
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
        </>
        )}

        {/* CTA Section */}
        <div className="text-center mt-16 p-8 bg-card rounded-lg border">
          <h2 className="text-2xl font-bold mb-4">هل تحتاج مساعدة إضافية؟</h2>
          <p className="text-muted-foreground mb-6">
            فريقنا جاهز لمساعدتك في أي استفسار أكاديمي أو تقني
          </p>
          <Button variant="outline" size="lg">
            تواصل معنا
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;