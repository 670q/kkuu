-- إنشاء جدول الكليات العامة
CREATE TABLE IF NOT EXISTS public.general_colleges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  name_en TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- إنشاء جدول التخصصات العامة
CREATE TABLE IF NOT EXISTS public.general_departments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  general_college_id UUID NOT NULL REFERENCES public.general_colleges(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  name_en TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(general_college_id, name)
);

-- إضافة أعمدة جديدة لجدول الأساتذة
ALTER TABLE public.professors 
ADD COLUMN IF NOT EXISTS general_college_id UUID REFERENCES public.general_colleges(id),
ADD COLUMN IF NOT EXISTS general_department_id UUID REFERENCES public.general_departments(id),
ADD COLUMN IF NOT EXISTS university_id UUID REFERENCES public.universities(id);

-- تفعيل Row Level Security
ALTER TABLE public.general_colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.general_departments ENABLE ROW LEVEL SECURITY;

-- سياسات الوصول للكليات العامة
CREATE POLICY "الكليات العامة مرئية للجميع" 
ON public.general_colleges 
FOR SELECT 
USING (true);

CREATE POLICY "المديرون فقط يديرون الكليات العامة" 
ON public.general_colleges 
FOR ALL 
USING (is_current_user_admin());

-- سياسات الوصول للتخصصات العامة
CREATE POLICY "التخصصات العامة مرئية للجميع" 
ON public.general_departments 
FOR SELECT 
USING (true);

CREATE POLICY "المديرون فقط يديرون التخصصات العامة" 
ON public.general_departments 
FOR ALL 
USING (is_current_user_admin());

-- إنشاء trigger لتحديث updated_at
CREATE TRIGGER update_general_colleges_updated_at
BEFORE UPDATE ON public.general_colleges
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_general_departments_updated_at
BEFORE UPDATE ON public.general_departments
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- إضافة الكليات العامة من الملف
INSERT INTO public.general_colleges (name, name_en) VALUES
('كلية الطب', 'College of Medicine'),
('كلية طب الأسنان', 'College of Dentistry'),
('كلية الصيدلة', 'College of Pharmacy'),
('كلية التمريض', 'College of Nursing'),
('كلية العلوم الطبية التطبيقية', 'College of Applied Medical Sciences'),
('كلية الصحة العامة', 'College of Public Health'),
('كلية الطب البيطري', 'College of Veterinary Medicine'),
('كلية الهندسة', 'College of Engineering'),
('كلية العمارة والتخطيط', 'College of Architecture and Planning'),
('كلية تصاميم البيئة', 'College of Environmental Design')
ON CONFLICT (name) DO NOTHING;