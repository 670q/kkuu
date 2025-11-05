import { Users, Calculator, BookOpen, Award, FileText, HeadphonesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface MainService {
  id: string;
  icon: string;
  title: string;
  description: string;
  link: string;
  display_order: number;
  is_active: boolean;
}

const getIconComponent = (iconName: string) => {
  const icons: { [key: string]: JSX.Element } = {
    'Users': <Users className="w-16 h-16 text-secondary mb-6 mx-auto" />,
    'Calculator': <Calculator className="w-16 h-16 text-secondary mb-6 mx-auto" />,
    'BookOpen': <BookOpen className="w-16 h-16 text-secondary mb-6 mx-auto" />,
    'Award': <Award className="w-16 h-16 text-secondary mb-6 mx-auto" />,
    'FileText': <FileText className="w-16 h-16 text-secondary mb-6 mx-auto" />,
    'HeadphonesIcon': <HeadphonesIcon className="w-16 h-16 text-secondary mb-6 mx-auto" />
  };
  return icons[iconName] || <BookOpen className="w-16 h-16 text-secondary mb-6 mx-auto" />;
};

const MainServices = () => {
  const [services, setServices] = useState<MainService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('main_services')
        .select('*')
        .eq('is_active', true)
        .order('display_order');

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            خدماتنا الأكاديمية
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            مجموعة شاملة من الخدمات المصممة لدعم رحلتك الأكاديمية وتحقيق أهدافك التعليمية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service) => (
            <Link
              key={service.id}
              to={service.link}
              className="group bg-card border border-border rounded-xl p-8 shadow-medium hover:shadow-large transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-center">
                <div className="transition-transform duration-300 group-hover:scale-110">
                  {getIconComponent(service.icon)}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainServices;
