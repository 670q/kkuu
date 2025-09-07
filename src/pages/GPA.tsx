import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GPACalculator from '@/components/GPACalculator';

const GPA = () => {
  return (
    <div className="min-h-screen" dir="rtl">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-4">حساب المعدل التراكمي</h1>
            <p className="text-lg text-muted-foreground">
              احسب معدلك الفصلي والتراكمي بسهولة ودقة
            </p>
          </div>
          <GPACalculator />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GPA;