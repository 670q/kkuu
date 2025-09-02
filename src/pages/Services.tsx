import { ArrowRight, Calculator, Users, BookOpen, Award, FileText, HeadphonesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Services = () => {
  const services = [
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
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