import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ThumbsUp, MessageCircle, TrendingUp } from 'lucide-react';
import professorIcon from '@/assets/professor-icon.jpg';

const sampleProfessors = [
  {
    id: 1,
    name: "د. أحمد محمد العلي",
    subject: "الرياضيات",
    university: "جامعة الملك سعود",
    college: "كلية العلوم",
    rating: 4.8,
    reviewCount: 127,
    difficulty: "متوسط",
    wouldTakeAgain: 92
  },
  {
    id: 2,
    name: "د. فاطمة أحمد القحطاني",
    subject: "الفيزياء",
    university: "جامعة الملك عبدالعزيز", 
    college: "كلية العلوم",
    rating: 4.6,
    reviewCount: 89,
    difficulty: "صعب",
    wouldTakeAgain: 85
  },
  {
    id: 3,
    name: "د. عبدالله سعد النمر",
    subject: "علوم الحاسب",
    university: "جامعة الملك فهد",
    college: "كلية علوم الحاسب",
    rating: 4.9,
    reviewCount: 156,
    difficulty: "سهل",
    wouldTakeAgain: 96
  }
];

const ProfessorRating = () => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'text-secondary fill-current'
            : i < rating
            ? 'text-secondary fill-current opacity-50'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="professors" className="py-16 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">تقييم الدكاترة</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اكتشف آراء الطلاب عن الدكاترة واختر الأنسب لك قبل التسجيل في المقرر
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {sampleProfessors.map((professor) => (
            <Card key={professor.id} className="hover:shadow-large transition-all duration-300 border-0 shadow-medium">
              <CardHeader className="text-center pb-2">
                <img
                  src={professorIcon}
                  alt={professor.name}
                  className="w-16 h-16 rounded-full mx-auto mb-3 shadow-soft"
                />
                <CardTitle className="text-lg">{professor.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{professor.subject}</p>
                <p className="text-xs text-muted-foreground">{professor.university} - {professor.college}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="flex items-center">
                    {renderStars(professor.rating)}
                  </div>
                  <span className="font-bold text-lg">{professor.rating}</span>
                  <span className="text-sm text-muted-foreground">({professor.reviewCount} تقييم)</span>
                </div>
                
                <div className="flex justify-center space-x-2 space-x-reverse">
                  <Badge 
                    variant={professor.difficulty === 'سهل' ? 'default' : professor.difficulty === 'متوسط' ? 'secondary' : 'destructive'}
                  >
                    {professor.difficulty}
                  </Badge>
                  <Badge variant="outline" className="border-success text-success">
                    <ThumbsUp className="w-3 h-3 ml-1" />
                    {professor.wouldTakeAgain}% يوصون
                  </Badge>
                </div>
                
                <div className="flex space-x-2 space-x-reverse">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Star className="w-4 h-4 ml-1" />
                    قيّم
                  </Button>
                  <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                    <MessageCircle className="w-4 h-4 ml-1" />
                    التفاصيل
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="shadow-medium">
            <TrendingUp className="w-5 h-5 ml-2" />
            عرض جميع التقييمات
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProfessorRating;