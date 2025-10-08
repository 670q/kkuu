import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Star, ArrowRight, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import professorIcon from '@/assets/professor-icon.jpg';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface Professor {
  id: string;
  name: string;
  title: string;
  rating_avg: number;
  rating_count: number;
  difficulty_level: string;
  would_take_again_percentage: number;
  subjects: string[];
  departments: {
    name: string;
    colleges: {
      name: string;
      universities: {
        name: string;
      };
    };
  };
}

interface Rating {
  id: string;
  rating: number;
  difficulty: number | null;
  would_take_again: boolean | null;
  comment: string | null;
  subject: string | null;
  created_at: string;
}

const ProfessorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [professor, setProfessor] = useState<Professor | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New rating form
  const [newRating, setNewRating] = useState(5);
  const [difficulty, setDifficulty] = useState(2); // 1=سهل, 2=متوسط, 3=صعب
  const [wouldTakeAgain, setWouldTakeAgain] = useState<boolean | null>(null);
  const [comment, setComment] = useState('');
  const [subject, setSubject] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProfessorData();
      fetchRatings();
    }
  }, [id]);

  const fetchProfessorData = async () => {
    try {
      const { data, error } = await supabase
        .from('professors')
        .select(`
          id, name, title, rating_avg, rating_count, difficulty_level,
          would_take_again_percentage, subjects,
          departments!inner(
            name,
            colleges!inner(
              name,
              universities!inner(name)
            )
          )
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      setProfessor(data);
    } catch (error) {
      console.error('Error fetching professor:', error);
      toast({
        title: "خطأ",
        description: "فشل تحميل بيانات الدكتور",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchRatings = async () => {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select('*')
        .eq('professor_id', id)
        .eq('is_approved', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setRatings(data || []);
    } catch (error) {
      console.error('Error fetching ratings:', error);
    }
  };

  const handleSubmitRating = async () => {
    if (!user) {
      toast({
        title: "تسجيل الدخول مطلوب",
        description: "يجب تسجيل الدخول أولاً لإضافة تقييم",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }

    if (!comment.trim() || !subject.trim() || wouldTakeAgain === null) {
      toast({
        title: "خطأ",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase
        .from('ratings')
        .insert({
          professor_id: id!,
          user_id: user.id,
          rating: newRating,
          difficulty,
          would_take_again: wouldTakeAgain,
          comment: comment.trim(),
          subject: subject.trim(),
          is_approved: false,
        });

      if (error) throw error;

      toast({
        title: "تم الإرسال",
        description: "تم إرسال تقييمك بنجاح وسيتم مراجعته قريباً",
      });

      // Reset form
      setNewRating(5);
      setDifficulty(2);
      setWouldTakeAgain(null);
      setComment('');
      setSubject('');
    } catch (error) {
      console.error('Error submitting rating:', error);
      toast({
        title: "خطأ",
        description: "فشل إرسال التقييم",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (rating: number, interactive = false, onRate?: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-6 h-6 ${interactive ? 'cursor-pointer' : ''} ${
          i < rating
            ? 'text-secondary fill-current'
            : 'text-gray-300'
        }`}
        onClick={() => interactive && onRate && onRate(i + 1)}
      />
    ));
  };

  const getDifficultyColor = (difficulty: number | null) => {
    if (!difficulty) return 'secondary';
    switch (difficulty) {
      case 1: return 'default'; // سهل
      case 2: return 'secondary'; // متوسط
      case 3: return 'destructive'; // صعب
      default: return 'secondary';
    }
  };

  const getDifficultyColorString = (difficulty: string) => {
    switch (difficulty) {
      case 'سهل': return 'default';
      case 'متوسط': return 'secondary';
      case 'صعب': return 'destructive';
      default: return 'secondary';
    }
  };

  const getDifficultyLabel = (difficulty: number | null) => {
    if (!difficulty) return 'غير محدد';
    switch (difficulty) {
      case 1: return 'سهل';
      case 2: return 'متوسط';
      case 3: return 'صعب';
      default: return 'غير محدد';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!professor) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg mb-4">لم يتم العثور على الدكتور</p>
          <Link to="/professors">
            <Button>العودة للدكاترة</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-muted/30 py-8" dir="rtl">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <div className="mb-6">
            <Link to="/professors">
              <Button variant="outline" className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                العودة للدكاترة
              </Button>
            </Link>
          </div>

          {/* Professor Info Card */}
          <Card className="mb-8 shadow-medium border-0">
            <CardHeader className="text-center">
              <img
                src={professorIcon}
                alt={professor.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 shadow-soft"
              />
              <CardTitle className="text-3xl mb-2">{professor.name}</CardTitle>
              <p className="text-lg text-muted-foreground">{professor.title}</p>
              <p className="text-muted-foreground">
                {professor.departments.colleges.universities.name} - {professor.departments.colleges.name}
              </p>
              <p className="text-muted-foreground">{professor.departments.name}</p>
            </CardHeader>
            
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="flex items-center justify-center space-x-2 space-x-reverse mb-2">
                    {renderStars(professor.rating_avg)}
                  </div>
                  <p className="text-3xl font-bold">{professor.rating_avg.toFixed(1)}</p>
                  <p className="text-sm text-muted-foreground">{professor.rating_count} تقييم</p>
                </div>
                
                <div>
                  <Badge variant={getDifficultyColorString(professor.difficulty_level)} className="mb-2">
                    {professor.difficulty_level}
                  </Badge>
                  <p className="text-sm text-muted-foreground">مستوى الصعوبة</p>
                </div>
                
                <div>
                  <p className="text-3xl font-bold text-success">{professor.would_take_again_percentage}%</p>
                  <p className="text-sm text-muted-foreground">يوصون بأخذ المادة معه مرة أخرى</p>
                </div>
              </div>

              {professor.subjects && professor.subjects.length > 0 && (
                <div className="mt-6 text-center">
                  <p className="font-medium mb-2">المواد:</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {professor.subjects.map((subject) => (
                      <Badge key={subject} variant="outline">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Add Rating Form */}
          <Card className="mb-8 shadow-medium border-0">
            <CardHeader>
              <CardTitle>أضف تقييمك</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block mb-2 font-medium">التقييم العام</label>
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  {renderStars(newRating, true, setNewRating)}
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium">المادة</label>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="مثال: مبادئ المحاسبة"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">مستوى الصعوبة</label>
                <div className="flex gap-2 justify-center">
                  <Button
                    variant={difficulty === 1 ? 'default' : 'outline'}
                    onClick={() => setDifficulty(1)}
                  >
                    سهل
                  </Button>
                  <Button
                    variant={difficulty === 2 ? 'default' : 'outline'}
                    onClick={() => setDifficulty(2)}
                  >
                    متوسط
                  </Button>
                  <Button
                    variant={difficulty === 3 ? 'default' : 'outline'}
                    onClick={() => setDifficulty(3)}
                  >
                    صعب
                  </Button>
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium">هل توصي بأخذ المادة معه مرة أخرى؟</label>
                <div className="flex gap-2 justify-center">
                  <Button
                    variant={wouldTakeAgain === true ? 'default' : 'outline'}
                    onClick={() => setWouldTakeAgain(true)}
                    className="flex items-center gap-2"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    نعم
                  </Button>
                  <Button
                    variant={wouldTakeAgain === false ? 'default' : 'outline'}
                    onClick={() => setWouldTakeAgain(false)}
                    className="flex items-center gap-2"
                  >
                    <ThumbsDown className="w-4 h-4" />
                    لا
                  </Button>
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium">التعليق</label>
                <Textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="شارك تجربتك مع هذا الدكتور..."
                  rows={4}
                />
              </div>

              <Button
                onClick={handleSubmitRating}
                disabled={submitting}
                className="w-full bg-gradient-primary hover:opacity-90"
              >
                {submitting ? 'جاري الإرسال...' : 'إرسال التقييم'}
              </Button>
            </CardContent>
          </Card>

          {/* Ratings List */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">التقييمات ({ratings.length})</h2>
            {ratings.length === 0 ? (
              <Card className="shadow-medium border-0">
                <CardContent className="py-8 text-center text-muted-foreground">
                  لا توجد تقييمات بعد. كن أول من يقيم!
                </CardContent>
              </Card>
            ) : (
              ratings.map((rating) => (
                <Card key={rating.id} className="shadow-medium border-0">
                  <CardContent className="py-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        {renderStars(rating.rating)}
                        <Badge variant={getDifficultyColor(rating.difficulty)}>
                          {getDifficultyLabel(rating.difficulty)}
                        </Badge>
                        {rating.would_take_again && (
                          <Badge variant="outline" className="border-success text-success">
                            <ThumbsUp className="w-3 h-3 ml-1" />
                            يوصي
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(rating.created_at).toLocaleDateString('ar-SA')}
                      </span>
                    </div>
                    <p className="font-medium mb-1">المادة: {rating.subject || 'غير محدد'}</p>
                    <p className="text-muted-foreground">{rating.comment || 'لا يوجد تعليق'}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProfessorDetail;
