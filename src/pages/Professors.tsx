import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Search, Filter, ThumbsUp, MessageCircle, ArrowRight } from 'lucide-react';
import NotificationBanner from '@/components/NotificationBanner';
import professorIcon from '@/assets/professor-icon.jpg';
import ProfessorRating from '@/components/ProfessorRating';
import { ProfessorRequestDialog } from '@/components/ProfessorRequestDialog';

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

interface University {
  id: string;
  name: string;
}

interface College {
  id: string;
  name: string;
  university_id: string;
}

interface Department {
  id: string;
  name: string;
  college_id: string;
}

const Professors = () => {
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [filteredProfessors, setFilteredProfessors] = useState<Professor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('all');
  const [selectedCollege, setSelectedCollege] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [loading, setLoading] = useState(true);
  
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    // Handle URL parameters for filtering
    const university = searchParams.get('university');
    if (university) {
      setSelectedUniversity(university);
    }
  }, [searchParams]);

  useEffect(() => {
    filterAndSortProfessors();
  }, [professors, searchQuery, selectedUniversity, selectedCollege, selectedDepartment, sortBy]);

  // Filter colleges when university changes
  const filteredColleges = colleges.filter(college => 
    selectedUniversity === 'all' || college.university_id === selectedUniversity
  );

  // Filter departments when college changes
  const filteredDepartments = departments.filter(department => 
    selectedCollege === 'all' || department.college_id === selectedCollege
  );

  const fetchData = async () => {
    try {
      // Fetch professors with their department, college, and university info
      const { data: professorsData, error: professorsError } = await supabase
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
        .order('rating_avg', { ascending: false });

      if (professorsError) throw professorsError;
      if (professorsData) setProfessors(professorsData);

      // Fetch universities for filter dropdown
      const { data: universitiesData, error: universitiesError } = await supabase
        .from('universities')
        .select('id, name')
        .order('ranking');

      if (universitiesError) throw universitiesError;
      if (universitiesData) setUniversities(universitiesData);

      // Fetch colleges for filter dropdown
      const { data: collegesData, error: collegesError } = await supabase
        .from('colleges')
        .select('id, name, university_id')
        .order('name');

      if (collegesError) throw collegesError;
      if (collegesData) setColleges(collegesData);

      // Fetch departments for filter dropdown
      const { data: departmentsData, error: departmentsError } = await supabase
        .from('departments')
        .select('id, name, college_id')
        .order('name');

      if (departmentsError) throw departmentsError;
      if (departmentsData) setDepartments(departmentsData);

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortProfessors = () => {
    let filtered = professors;

    // Remove duplicates by professor name and department
    const uniqueProfessors = new Map();
    filtered.forEach(professor => {
      const key = `${professor.name}-${professor.departments.name}-${professor.departments.colleges.name}-${professor.departments.colleges.universities.name}`;
      if (!uniqueProfessors.has(key)) {
        uniqueProfessors.set(key, professor);
      }
    });
    filtered = Array.from(uniqueProfessors.values());

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(professor =>
        professor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        professor.departments.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        professor.departments.colleges.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        professor.subjects.some(subject => subject.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // University filter
    if (selectedUniversity && selectedUniversity !== 'all') {
      const selectedUniv = universities.find(u => u.id === selectedUniversity);
      if (selectedUniv) {
        filtered = filtered.filter(professor =>
          professor.departments.colleges.universities.name === selectedUniv.name
        );
      }
    }

    // College filter
    if (selectedCollege && selectedCollege !== 'all') {
      const selectedCol = colleges.find(c => c.id === selectedCollege);
      if (selectedCol) {
        filtered = filtered.filter(professor =>
          professor.departments.colleges.name === selectedCol.name
        );
      }
    }

    // Department filter
    if (selectedDepartment && selectedDepartment !== 'all') {
      const selectedDept = departments.find(d => d.id === selectedDepartment);
      if (selectedDept) {
        filtered = filtered.filter(professor =>
          professor.departments.name === selectedDept.name
        );
      }
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating_avg - a.rating_avg;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'reviews':
          return b.rating_count - a.rating_count;
        default:
          return 0;
      }
    });

    setFilteredProfessors(filtered);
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
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p>جاري تحميل الدكاترة...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8" dir="rtl">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowRight className="w-4 h-4" />
              العودة للرئيسية
            </Button>
          </Link>
        </div>

        <NotificationBanner />
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">تقييم الدكاترة</h1>
          <p className="text-muted-foreground text-lg mb-6">
            اكتشف آراء الطلاب عن الدكاترة واختر الأنسب لك
          </p>
          
          {/* Professor Request Button - Prominent */}
          <div className="flex justify-center">
            <ProfessorRequestDialog />
          </div>
        </div>

        {/* Search and Filter Section */}
        <Card className="mb-8 shadow-medium border-0">
          <CardContent className="p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="relative col-span-1 md:col-span-2 lg:col-span-2">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="ابحث عن دكتور أو مادة..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select 
                value={selectedUniversity} 
                onValueChange={(value) => {
                  setSelectedUniversity(value);
                  setSelectedCollege('all');
                  setSelectedDepartment('all');
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الجامعة" />
                </SelectTrigger>
                <SelectContent className="bg-background border z-50">
                  <SelectItem value="all">جميع الجامعات</SelectItem>
                  {universities
                    .filter((university) => university.name && university.name.trim() !== '')
                    .map((university) => (
                      <SelectItem key={university.id} value={university.id}>
                        {university.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>

              <Select 
                value={selectedCollege} 
                onValueChange={(value) => {
                  setSelectedCollege(value);
                  setSelectedDepartment('all');
                }}
                disabled={selectedUniversity === 'all'}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الكلية" />
                </SelectTrigger>
                <SelectContent className="bg-background border z-50">
                  <SelectItem value="all">جميع الكليات</SelectItem>
                  {filteredColleges.map((college) => (
                    <SelectItem key={college.id} value={college.id}>
                      {college.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select 
                value={selectedDepartment} 
                onValueChange={setSelectedDepartment}
                disabled={selectedCollege === 'all'}
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر القسم" />
                </SelectTrigger>
                <SelectContent className="bg-background border z-50">
                  <SelectItem value="all">جميع الأقسام</SelectItem>
                  {filteredDepartments.map((department) => (
                    <SelectItem key={department.id} value={department.id}>
                      {department.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-background border z-50">
                  <SelectItem value="rating">الأعلى تقييماً</SelectItem>
                  <SelectItem value="reviews">الأكثر تقييماً</SelectItem>
                  <SelectItem value="name">الاسم (أ-ي)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => {
                setSearchQuery('');
                setSelectedUniversity('all');
                setSelectedCollege('all');
                setSelectedDepartment('all');
                setSortBy('rating');
              }}>
                <Filter className="w-4 h-4 ml-2" />
                مسح الفلاتر
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            تم العثور على {filteredProfessors.length} دكتور
          </p>
        </div>

        {/* Professors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredProfessors.map((professor) => (
            <Card key={professor.id} className="hover:shadow-large transition-all duration-300 border-0 shadow-medium">
              <CardHeader className="text-center pb-2">
                <img
                  src={professorIcon}
                  alt={professor.name}
                  className="w-16 h-16 rounded-full mx-auto mb-3 shadow-soft"
                />
                <CardTitle className="text-lg">{professor.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{professor.title}</p>
                <p className="text-xs text-muted-foreground">
                  {professor.departments.colleges.universities.name} - {professor.departments.colleges.name}
                </p>
                <p className="text-xs text-muted-foreground">{professor.departments.name}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Rating */}
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <div className="flex items-center">
                    {renderStars(professor.rating_avg)}
                  </div>
                  <span className="font-bold text-lg">{professor.rating_avg.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({professor.rating_count} تقييم)</span>
                </div>
                
                {/* Badges */}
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
                  <p className="text-sm font-medium mb-2">المواد:</p>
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
                
                {/* Action Buttons */}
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

        {/* No Results */}
        {filteredProfessors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">
              لم يتم العثور على دكاترة بالمعايير المحددة
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery('');
              setSelectedUniversity('all');
              setSelectedCollege('all');
              setSelectedDepartment('all');
            }}>
              مسح الفلاتر
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Professors;