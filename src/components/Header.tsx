import { Button } from '@/components/ui/button';
import { BookOpen, Calculator, Star, Users } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-background/95 backdrop-blur-sm shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-primary p-2 rounded-lg shadow-primary">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              جامعتي
            </h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
            <a href="#professors" className="flex items-center space-x-2 space-x-reverse text-foreground hover:text-primary transition-colors">
              <Star className="w-4 h-4" />
              <span>تقييم الدكاترة</span>
            </a>
            <a href="#calculator" className="flex items-center space-x-2 space-x-reverse text-foreground hover:text-primary transition-colors">
              <Calculator className="w-4 h-4" />
              <span>حساب المعدل</span>  
            </a>
            <a href="#universities" className="flex items-center space-x-2 space-x-reverse text-foreground hover:text-primary transition-colors">
              <Users className="w-4 h-4" />
              <span>الجامعات</span>
            </a>
          </nav>

          <div className="flex items-center space-x-4 space-x-reverse">
            <Button variant="outline" size="sm">
              تسجيل دخول
            </Button>
            <Button variant="default" size="sm" className="bg-gradient-primary hover:opacity-90 shadow-primary">
              إنشاء حساب
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;