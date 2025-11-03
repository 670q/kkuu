-- إضافة تخصصات كلية التربية
DO $$
DECLARE
  education_college_id UUID;
BEGIN
  SELECT id INTO education_college_id FROM public.general_colleges WHERE name = 'كلية التربية' LIMIT 1;
  
  IF education_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (education_college_id, 'المناهج وطرق التدريس', 'Curriculum and Instruction'),
    (education_college_id, 'الإدارة التربوية', 'Educational Administration'),
    (education_college_id, 'علم النفس التربوي', 'Educational Psychology'),
    (education_college_id, 'التربية الخاصة', 'Special Education'),
    (education_college_id, 'تقنيات التعليم', 'Educational Technology'),
    (education_college_id, 'رياض الأطفال', 'Kindergarten'),
    (education_college_id, 'التربية الفنية', 'Art Education'),
    (education_college_id, 'التربية البدنية', 'Physical Education'),
    (education_college_id, 'تعليم الكبار', 'Adult Education'),
    (education_college_id, 'الإرشاد النفسي', 'Psychological Counseling')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;

-- إضافة تخصصات كلية إدارة الأعمال
DO $$
DECLARE
  business_college_id UUID;
BEGIN
  SELECT id INTO business_college_id FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال' LIMIT 1;
  
  IF business_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (business_college_id, 'إدارة الأعمال', 'Business Administration'),
    (business_college_id, 'المحاسبة', 'Accounting'),
    (business_college_id, 'التمويل', 'Finance'),
    (business_college_id, 'التسويق', 'Marketing'),
    (business_college_id, 'نظم المعلومات الإدارية', 'Management Information Systems'),
    (business_college_id, 'إدارة الموارد البشرية', 'Human Resources Management'),
    (business_college_id, 'الإدارة العامة', 'Public Administration'),
    (business_college_id, 'ريادة الأعمال', 'Entrepreneurship'),
    (business_college_id, 'إدارة الخدمات الصحية', 'Healthcare Management'),
    (business_college_id, 'التجارة الإلكترونية', 'E-Commerce'),
    (business_college_id, 'الاقتصاد', 'Economics'),
    (business_college_id, 'إدارة الابتكار', 'Innovation Management')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;

-- إضافة تخصصات كلية الشريعة والدراسات الإسلامية
DO $$
DECLARE
  sharia_college_id UUID;
BEGIN
  SELECT id INTO sharia_college_id FROM public.general_colleges WHERE name = 'كلية الشريعة والدراسات الإسلامية' LIMIT 1;
  
  IF sharia_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (sharia_college_id, 'الشريعة الإسلامية', 'Islamic Sharia'),
    (sharia_college_id, 'الفقه', 'Islamic Jurisprudence'),
    (sharia_college_id, 'أصول الفقه', 'Principles of Jurisprudence'),
    (sharia_college_id, 'العقيدة', 'Islamic Theology'),
    (sharia_college_id, 'القرآن الكريم', 'Quran Studies'),
    (sharia_college_id, 'الحديث الشريف', 'Hadith Studies'),
    (sharia_college_id, 'الدعوة والثقافة الإسلامية', 'Islamic Propagation and Culture'),
    (sharia_college_id, 'السياسة الشرعية', 'Islamic Politics'),
    (sharia_college_id, 'القضاء', 'Islamic Judiciary'),
    (sharia_college_id, 'الاقتصاد الإسلامي', 'Islamic Economics')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;