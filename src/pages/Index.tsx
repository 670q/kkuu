import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NotificationBanner from '@/components/NotificationBanner';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProfessorRating from '@/components/ProfessorRating';
import GPACalculator from '@/components/GPACalculator';
import UniversitiesSection from '@/components/UniversitiesSection';
import Footer from '@/components/Footer';

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    // التحقق من الهاش في الـ URL والانتقال إلى القسم المحدد
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      <NotificationBanner />
      <HeroSection />
      <ProfessorRating />
      <GPACalculator />
      <UniversitiesSection />
      <Footer />
    </div>
  );
};

export default Index;
