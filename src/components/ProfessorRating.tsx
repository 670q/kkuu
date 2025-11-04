import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ThumbsUp, MessageCircle, TrendingUp } from 'lucide-react';
import professorIcon from '@/assets/professor-icon.jpg';

interface Professor {
  id: string;
  name: string;
  title: string;
  rating_avg: number;
  rating_count: number;
  difficulty_level: string;
  would_take_again_percentage: number;
  subjects: string[];
  departments?: {
    name: string;
    colleges: {
      name: string;
      universities: {
        name: string;
      };
    };
  } | null;
  general_departments?: {
    name: string;
    general_colleges: {
      name: string;
    };
  } | null;
  universities?: {
    name: string;
  } | null;
}

const ProfessorRating = () => {
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfessors();
  }, []);

  const fetchProfessors = async () => {
    try {
      const { data, error } = await supabase
        .from('professors')
        .select(`
          id, name, title, rating_avg, rating_count, difficulty_level, 
          would_take_again_percentage, subjects,
          departments(
            name,
            colleges(
              name,
              universities(name)
            )
          ),
          general_departments(
            name,
            general_colleges(name)
          ),
          universities(name)
        `)
        .order('rating_avg', { ascending: false })
        .limit(6);

      if (error) throw error;
      if (data) setProfessors(data);
    } catch (error) {
      console.error('Error fetching professors:', error);
    } finally {
      setLoading(false);
    }
  };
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

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'سهل': return 'default';
      case 'متوسط': return 'secondary';
      case 'صعب': return 'destructive';
      default: return 'secondary';
    }
  };

  if (loading) {
    return (
      <section id="professors" className="py-16 bg-gradient-card">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>جاري تحميل الدكاترة...</p>
        </div>
      </section>
    );
  }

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
          {professors.map((professor) => (
            <Card key={professor.id} className="hover:shadow-large transition-all duration-300 border-0 shadow-medium">
              <CardHeader className="text-center pb-2">
                <img
                  src={professorIcon}
                  alt={professor.name}
                  className="w-16 h-16 rounded-full mx-auto mb-3 shadow-soft"
                />
                <CardTitle className="text-lg">{professor.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{professor.title}</p>
                {professor.departments?.colleges?.universities ? (
                  <>
                    <p className="text-xs text-muted-foreground">
                      {professor.departments.colleges.universities.name} - {professor.departments.colleges.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{professor.departments.name}</p>
                  </>
                ) : (
                  <>
                    <p className="text-xs text-muted-foreground">
                      {professor.universities?.name || 'جميع الجامعات'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {professor.general_departments?.general_colleges?.name || ''} - {professor.general_departments?.name || ''}
                    </p>
                  </>
                )}
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="flex items-center">
                    {renderStars(professor.rating_avg)}
                  </div>
                  <span className="font-bold text-lg">{professor.rating_avg.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({professor.rating_count} تقييم)</span>
                </div>
                
                <div className="flex justify-center space-x-2 space-x-reverse">
                  <Badge variant={getDifficultyColor(professor.difficulty_level)}>
                    {professor.difficulty_level}
                  </Badge>
                  <Badge variant="outline" className="border-success text-success">
                    <ThumbsUp className="w-3 h-3 ml-1" />
                    {professor.would_take_again_percentage}% يوصون
                  </Badge>
                </div>

                {/* Subjects */}
                <div className="text-center">
                  <div className="flex flex-wrap justify-center gap-1">
                    {professor.subjects?.slice(0, 2).map((subject) => (
                      <Badge key={subject} variant="outline" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                    {professor.subjects?.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{professor.subjects.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-2 space-x-reverse">
                  <Link to={`/professors/${professor.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <Star className="w-4 h-4 ml-1" />
                      قيّم
                    </Button>
                  </Link>
                  <Link to={`/professors/${professor.id}`} className="flex-1">
                    <Button size="sm" className="w-full bg-gradient-primary hover:opacity-90">
                      <MessageCircle className="w-4 h-4 ml-1" />
                      التفاصيل
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/professors">
            <Button size="lg" variant="outline" className="shadow-medium">
              <TrendingUp className="w-5 h-5 ml-2" />
              عرض جميع التقييمات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProfessorRating;