import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Calculator, Star } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0">
        <img 
          src={heroImage}
          alt="Hero background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>
      
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            منصة الطلاب السعودية 
            <span className="block text-secondary">الموحدة</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
            اكتشف تقييمات الدكاترة، احسب معدلك التراكمي، وتواصل مع زملائك في جميع الجامعات السعودية
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-large" asChild>
              <a href="/professors">
                <Star className="w-5 h-5 ml-2" />
                ابدأ التقييم الآن
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/20 backdrop-blur-sm border-white/40 text-white hover:bg-white hover:text-primary shadow-large" asChild>
              <a href="/gpa">
                <Calculator className="w-5 h-5 ml-2" />
                احسب معدلك
                <ArrowLeft className="w-4 h-4 mr-2" />
              </a>
            </Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <a href="/professors" className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-medium hover:bg-white/20 transition-all cursor-pointer">
              <Star className="w-12 h-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-2">تقييم الدكاترة</h3>
              <p className="opacity-90">اطلع على تقييمات وآراء الطلاب عن الدكاترة في جامعتك</p>
            </a>
            
            <a href="/gpa" className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-medium hover:bg-white/20 transition-all cursor-pointer">
              <Calculator className="w-12 h-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-2">حساب المعدل</h3>
              <p className="opacity-90">احسب معدلك الفصلي والتراكمي بسهولة ودقة</p>
            </a>
            
            <a href="/summaries" className="bg-white/10 backdrop-blur-sm rounded-lg p-6 shadow-medium hover:bg-white/20 transition-all cursor-pointer">
              <BookOpen className="w-12 h-12 text-secondary mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-2">الملخصات والمراجع</h3>
              <p className="opacity-90">مكتبة شاملة من الملخصات والمراجع الأكاديمية</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;