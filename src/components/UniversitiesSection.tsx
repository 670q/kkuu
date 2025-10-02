import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { MapPin, Users, BookOpen, ExternalLink, ChevronDown, Building2, GraduationCap } from 'lucide-react';

interface University {
  id: string;
  name: string;
  city: string;
  students_count: number;
  professors_count: number;
  ranking: number | null;
  colleges?: College[];
}

interface College {
  id: string;
  name: string;
  departments?: Department[];
}

interface Department {
  id: string;
  name: string;
  professors?: Professor[];
}

interface Professor {
  id: string;
  name: string;
  title: string;
  rating_avg: number;
  rating_count: number;
}

const UniversitiesSection = () => {
  const [universities, setUniversities] = useState<University[]>([]);
  const [expandedUniversity, setExpandedUniversity] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUniversities();
  }, []);

  const fetchUniversities = async () => {
    try {
      const { data, error } = await supabase
        .from('universities')
        .select(`
          id, name, city, students_count, professors_count, ranking,
          colleges (
            id, name,
            departments (
              id, name,
              professors (id, name, title, rating_avg, rating_count)
            )
          )
        `)
        .order('ranking')
        .limit(6);

      if (error) throw error;
      if (data) setUniversities(data.filter(u => u.name && u.name.trim()));
    } catch (error) {
      console.error('Error fetching universities:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="universities" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>جاري تحميل الجامعات...</p>
        </div>
      </section>
    );
  }
  return (
    <section id="universities" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">الجامعات السعودية</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            استكشف جميع الجامعات السعودية واطلع على تقييمات الدكاترة في كل جامعة
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
          {universities.map((university) => (
            <Card key={university.id} className="hover:shadow-large transition-all duration-300 border-0 shadow-medium">
              <CardHeader className="text-center">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="text-xs">
                    #{university.ranking || 'غير محدد'}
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
                    {university.students_count.toLocaleString()} طالب
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 ml-1" />
                    {university.professors_count} دكتور
                  </div>
                </div>
                
                {/* الكليات والتخصصات */}
                <Collapsible 
                  open={expandedUniversity === university.id} 
                  onOpenChange={() => setExpandedUniversity(expandedUniversity === university.id ? null : university.id)}
                >
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="w-full justify-between p-2 h-auto hover:bg-accent">
                      <span className="text-sm font-medium">
                        عرض الكليات والتخصصات ({university.colleges?.length || 0} كلية)
                      </span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${
                        expandedUniversity === university.id ? 'transform rotate-180' : ''
                      }`} />
                    </Button>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent className="space-y-3 mt-2 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
                    {university.colleges && university.colleges.length > 0 ? (
                      university.colleges.map((college) => (
                        <div key={college.id} className="border rounded-lg p-3 bg-muted/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Building2 className="h-4 w-4 text-primary" />
                            <h4 className="font-medium text-sm">{college.name}</h4>
                            <Badge variant="secondary" className="text-xs">
                              {college.departments?.length || 0} تخصص
                            </Badge>
                          </div>
                          
                          {college.departments && college.departments.length > 0 && (
                            <div className="space-y-2">
                              <div className="flex flex-wrap gap-1">
                                {college.departments.slice(0, 4).map((department) => (
                                  <Badge key={department.id} variant="outline" className="text-xs">
                                    <GraduationCap className="h-3 w-3 ml-1" />
                                    {department.name}
                                  </Badge>
                                ))}
                                {college.departments.length > 4 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{college.departments.length - 4}
                                  </Badge>
                                )}
                              </div>
                              
                              {/* أفضل الدكاترة في هذه الكلية */}
                              {college.departments.some(d => d.professors && d.professors.length > 0) && (
                                <div>
                                  <p className="text-xs text-muted-foreground mb-1">أفضل الدكاترة:</p>
                                  <div className="flex flex-wrap gap-1">
                                    {college.departments
                                      .flatMap(d => d.professors || [])
                                      .sort((a, b) => b.rating_avg - a.rating_avg)
                                      .slice(0, 3)
                                      .map((professor) => (
                                        <Badge key={professor.id} variant="secondary" className="text-xs">
                                          {professor.title} {professor.name}
                                          {professor.rating_count > 0 && (
                                            <span className="mr-1">⭐ {professor.rating_avg.toFixed(1)}</span>
                                          )}
                                        </Badge>
                                      ))
                                    }
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        لا توجد كليات مسجلة حاليًا
                      </p>
                    )}
                  </CollapsibleContent>
                </Collapsible>
                
                <div className="flex gap-2">
                  <Link to={`/professors?university=${encodeURIComponent(university.name)}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="w-4 h-4 ml-2" />
                      عرض الدكاترة
                    </Button>
                  </Link>
                </div>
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