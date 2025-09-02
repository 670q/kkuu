import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Users, BookOpen, ExternalLink } from 'lucide-react';

const universities = [
  {
    id: 1,
    name: "جامعة الملك سعود",
    city: "الرياض",
    studentsCount: 65000,
    professorsCount: 1200,
    colleges: ["الطب", "الهندسة", "العلوم", "الآداب", "إدارة الأعمال"],
    ranking: 1
  },
  {
    id: 2,
    name: "جامعة الملك عبدالعزيز",
    city: "جدة",
    studentsCount: 82000,
    professorsCount: 1500,
    colleges: ["الطب", "الهندسة", "العلوم", "الاقتصاد", "الآداب"],
    ranking: 2
  },
  {
    id: 3,
    name: "جامعة الملك فهد للبترول والمعادن",
    city: "الظهران",
    studentsCount: 15000,
    professorsCount: 800,
    colleges: ["الهندسة", "العلوم", "إدارة الأعمال", "العلوم التطبيقية"],
    ranking: 3
  },
  {
    id: 4,
    name: "جامعة الملك عبدالله للعلوم والتقنية",
    city: "ثول",
    studentsCount: 3000,
    professorsCount: 400,
    colleges: ["العلوم الفيزيائية", "العلوم البيولوجية", "الحاسب الآلي", "الهندسة"],
    ranking: 4
  },
  {
    id: 5,
    name: "الجامعة الإسلامية",
    city: "المدينة المنورة",
    studentsCount: 25000,
    professorsCount: 600,
    colleges: ["الشريعة", "الدعوة", "القرآن الكريم", "اللغة العربية"],
    ranking: 5
  },
  {
    id: 6,
    name: "جامعة أم القرى",
    city: "مكة المكرمة",
    studentsCount: 45000,
    professorsCount: 900,
    colleges: ["الشريعة", "التربية", "اللغة العربية", "العلوم التطبيقية"],
    ranking: 6
  }
];

const UniversitiesSection = () => {
  return (
    <section id="universities" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">الجامعات السعودية</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            استكشف جميع الجامعات السعودية واطلع على تقييمات الدكاترة في كل جامعة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((university) => (
            <Card key={university.id} className="hover:shadow-large transition-all duration-300 border-0 shadow-medium">
              <CardHeader className="text-center">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    #{university.ranking}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    <MapPin className="w-3 h-3 ml-1" />
                    {university.city}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{university.name}</CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 ml-1" />
                    {university.studentsCount.toLocaleString()} طالب
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 ml-1" />
                    {university.professorsCount} دكتور
                  </div>
                </div>
                
                <div>
                  <p className="text-sm font-medium mb-2">الكليات الرئيسية:</p>
                  <div className="flex flex-wrap gap-1">
                    {university.colleges.slice(0, 3).map((college) => (
                      <Badge key={college} variant="outline" className="text-xs">
                        {college}
                      </Badge>
                    ))}
                    {university.colleges.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{university.colleges.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  <ExternalLink className="w-4 h-4 ml-2" />
                  عرض الدكاترة
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button size="lg" className="bg-gradient-primary hover:opacity-90 shadow-primary">
            عرض جميع الجامعات
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UniversitiesSection;