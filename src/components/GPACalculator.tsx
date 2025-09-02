import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, Plus, Trash2, BookOpen } from 'lucide-react';

interface Course {
  id: string;
  name: string;
  grade: string;
  hours: number;
}

const gradePoints: { [key: string]: number } = {
  'A+': 5.0,
  'A': 4.75,
  'B+': 4.5,
  'B': 4.0,
  'C+': 3.5,
  'C': 3.0,
  'D+': 2.5,
  'D': 2.0,
  'F': 0.0
};

const GPACalculator = () => {
  const [courses, setCourses] = useState<Course[]>([
    { id: '1', name: '', grade: '', hours: 3 }
  ]);
  const [currentGPA, setCurrentGPA] = useState<string>('');
  const [currentHours, setCurrentHours] = useState<string>('');

  const addCourse = () => {
    const newCourse = {
      id: Date.now().toString(),
      name: '',
      grade: '',
      hours: 3
    };
    setCourses([...courses, newCourse]);
  };

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(course => course.id !== id));
    }
  };

  const updateCourse = (id: string, field: keyof Course, value: string | number) => {
    setCourses(courses.map(course => 
      course.id === id ? { ...course, [field]: value } : course
    ));
  };

  const calculateSemesterGPA = () => {
    const validCourses = courses.filter(course => course.grade && course.hours > 0);
    if (validCourses.length === 0) return 0;

    const totalPoints = validCourses.reduce((sum, course) => 
      sum + (gradePoints[course.grade] * course.hours), 0
    );
    const totalHours = validCourses.reduce((sum, course) => sum + course.hours, 0);
    
    return totalHours > 0 ? totalPoints / totalHours : 0;
  };

  const calculateCumulativeGPA = () => {
    const semesterGPA = calculateSemesterGPA();
    const semesterHours = courses.reduce((sum, course) => 
      course.grade ? sum + course.hours : sum, 0
    );
    
    if (!currentGPA || !currentHours) return semesterGPA;
    
    const currentGPANum = parseFloat(currentGPA);
    const currentHoursNum = parseFloat(currentHours);
    
    const totalPoints = (currentGPANum * currentHoursNum) + (semesterGPA * semesterHours);
    const totalHours = currentHoursNum + semesterHours;
    
    return totalHours > 0 ? totalPoints / totalHours : 0;
  };

  return (
    <section id="calculator" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">حاسبة المعدل التراكمي</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            احسب معدلك الفصلي والتراكمي بدقة واحفظ النتائج في حسابك
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="shadow-medium border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 ml-2" />
                  المقررات الدراسية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {courses.map((course, index) => (
                  <div key={course.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
                    <div>
                      <Label>اسم المقرر</Label>
                      <Input
                        placeholder="مثال: الرياضيات"
                        value={course.name}
                        onChange={(e) => updateCourse(course.id, 'name', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label>الدرجة</Label>
                      <Select value={course.grade} onValueChange={(value) => updateCourse(course.id, 'grade', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الدرجة" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.keys(gradePoints).map((grade) => (
                            <SelectItem key={grade} value={grade}>
                              {grade} ({gradePoints[grade]})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label>الساعات المعتمدة</Label>
                      <Input
                        type="number"
                        min="1"
                        max="6"
                        value={course.hours}
                        onChange={(e) => updateCourse(course.id, 'hours', parseInt(e.target.value) || 0)}
                      />
                    </div>
                    
                    <div className="flex items-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeCourse(course.id)}
                        disabled={courses.length === 1}
                        className="w-full"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                
                <Button onClick={addCourse} variant="outline" className="w-full">
                  <Plus className="w-4 h-4 ml-2" />
                  إضافة مقرر
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="shadow-medium border-0">
              <CardHeader>
                <CardTitle>المعدل السابق (اختياري)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>المعدل التراكمي الحالي</Label>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    max="5"
                    placeholder="4.00"
                    value={currentGPA}
                    onChange={(e) => setCurrentGPA(e.target.value)}
                  />
                </div>
                <div>
                  <Label>الساعات المكتسبة</Label>
                  <Input
                    type="number"
                    min="0"
                    placeholder="60"
                    value={currentHours}
                    onChange={(e) => setCurrentHours(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-primary border-primary bg-gradient-card">
              <CardHeader>
                <CardTitle className="flex items-center text-primary">
                  <Calculator className="w-5 h-5 ml-2" />
                  النتائج
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {calculateSemesterGPA().toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">المعدل الفصلي</div>
                </div>
                
                <div className="text-center pt-4 border-t">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {calculateCumulativeGPA().toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">المعدل التراكمي</div>
                </div>
                
                <Button className="w-full bg-gradient-primary hover:opacity-90 shadow-primary">
                  حفظ النتائج
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GPACalculator;