-- إنشاء جدول للخدمات الرئيسية
CREATE TABLE IF NOT EXISTS public.main_services (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  icon TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  link TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- تفعيل RLS
ALTER TABLE public.main_services ENABLE ROW LEVEL SECURITY;

-- السماح للجميع بالمشاهدة
CREATE POLICY "الخدمات الرئيسية مرئية للجميع"
ON public.main_services
FOR SELECT
USING (is_active = true);

-- المديرون فقط يديرون الخدمات
CREATE POLICY "المديرون فقط يديرون الخدمات الرئيسية"
ON public.main_services
FOR ALL
USING (is_current_user_admin());

-- إدخال البيانات الأولية
INSERT INTO public.main_services (icon, title, description, link, display_order) VALUES
('BookOpen', 'دليل الجامعات', 'معلومات شاملة عن الجامعات السعودية وتخصصاتها وبرامجها الأكاديمية', '/#universities', 1),
('Calculator', 'حساب المعدل التراكمي', 'أداة سهلة وسريعة لحساب المعدل التراكمي (GPA) بدقة عالية', '/gpa', 2),
('Users', 'تقييم الدكاترة', 'اطلع على تقييمات وآراء الطلاب عن الدكاترة في جامعتك مع تفاصيل المواد', '/professors', 3),
('HeadphonesIcon', 'الدعم الأكاديمي', 'استشارات وإرشاد أكاديمي من خبراء ومختصين في التعليم العالي', '/services', 4),
('FileText', 'الملخصات والمراجع', 'مكتبة شاملة من الملخصات والمراجع الأكاديمية المفيدة لمختلف التخصصات', '/summaries', 5),
('Award', 'الإنجازات الأكاديمية', 'تتبع إنجازاتك الأكاديمية والجوائز والشهادات التي حصلت عليها', '/services', 6);

-- إنشاء trigger لتحديث updated_at
CREATE TRIGGER update_main_services_updated_at
BEFORE UPDATE ON public.main_services
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();