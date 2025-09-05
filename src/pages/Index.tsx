import NotificationBanner from '@/components/NotificationBanner';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProfessorRating from '@/components/ProfessorRating';
import GPACalculator from '@/components/GPACalculator';
import UniversitiesSection from '@/components/UniversitiesSection';
import Footer from '@/components/Footer';

const Index = () => {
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
