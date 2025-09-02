import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 space-x-reverse mb-4">
              <div className="bg-secondary p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">جامعتي</h3>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              المنصة الطلابية السعودية الموحدة التي تجمع أهم خدمات الطلاب الجامعيين من تقييم الدكاترة وحساب المعدل وخدمات أخرى متنوعة.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="mailto:info@jamity.sa" className="flex items-center text-sm hover:text-secondary transition-colors">
                <Mail className="w-4 h-4 ml-2" />
                info@jamity.sa
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">الخدمات</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#professors" className="hover:text-secondary transition-colors">تقييم الدكاترة</a></li>
              <li><a href="#calculator" className="hover:text-secondary transition-colors">حساب المعدل</a></li>
              <li><a href="#universities" className="hover:text-secondary transition-colors">الجامعات</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">المنتدى</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">الدعم</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-secondary transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">تواصل معنا</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">شروط الاستخدام</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © 2024 جامعتي. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;