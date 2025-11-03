-- إضافة تخصصات كلية الهندسة
DO $$
DECLARE
  engineering_college_id UUID;
BEGIN
  SELECT id INTO engineering_college_id FROM public.general_colleges WHERE name = 'كلية الهندسة' LIMIT 1;
  
  IF engineering_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (engineering_college_id, 'الهندسة الكهربائية', 'Electrical Engineering'),
    (engineering_college_id, 'الهندسة الميكانيكية', 'Mechanical Engineering'),
    (engineering_college_id, 'الهندسة المدنية', 'Civil Engineering'),
    (engineering_college_id, 'الهندسة الكيميائية', 'Chemical Engineering'),
    (engineering_college_id, 'الهندسة الصناعية', 'Industrial Engineering'),
    (engineering_college_id, 'هندسة البترول والغاز الطبيعي', 'Petroleum and Natural Gas Engineering'),
    (engineering_college_id, 'هندسة التعدين', 'Mining Engineering'),
    (engineering_college_id, 'هندسة المساحة', 'Surveying Engineering'),
    (engineering_college_id, 'الهندسة النووية', 'Nuclear Engineering'),
    (engineering_college_id, 'هندسة الطيران', 'Aerospace Engineering'),
    (engineering_college_id, 'الهندسة البيئية', 'Environmental Engineering'),
    (engineering_college_id, 'الهندسة الطبية الحيوية', 'Biomedical Engineering'),
    (engineering_college_id, 'هندسة النقل والمرور', 'Transportation and Traffic Engineering'),
    (engineering_college_id, 'الهندسة الحرارية وتقنية تحلية المياه', 'Thermal Engineering and Water Desalination'),
    (engineering_college_id, 'هندسة المباني', 'Building Engineering'),
    (engineering_college_id, 'هندسة الإنتاج والتصميم الميكانيكي', 'Production and Mechanical Design Engineering'),
    (engineering_college_id, 'هندسة الحاسبات', 'Computer Engineering'),
    (engineering_college_id, 'هندسة البرمجيات', 'Software Engineering'),
    (engineering_college_id, 'هندسة الشبكات والاتصالات', 'Network and Communication Engineering'),
    (engineering_college_id, 'السلامة المهنية', 'Occupational Safety')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;

-- إضافة تخصصات كلية علوم الحاسب والمعلومات
DO $$
DECLARE
  cs_college_id UUID;
BEGIN
  SELECT id INTO cs_college_id FROM public.general_colleges WHERE name = 'كلية علوم الحاسب والمعلومات' LIMIT 1;
  
  IF cs_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (cs_college_id, 'علوم الحاسب', 'Computer Science'),
    (cs_college_id, 'نظم المعلومات', 'Information Systems'),
    (cs_college_id, 'تقنية المعلومات', 'Information Technology'),
    (cs_college_id, 'هندسة البرمجيات', 'Software Engineering'),
    (cs_college_id, 'الشبكات والاتصالات', 'Networks and Communications'),
    (cs_college_id, 'الأمن السيبراني', 'Cybersecurity'),
    (cs_college_id, 'علم البيانات', 'Data Science'),
    (cs_college_id, 'الذكاء الاصطناعي', 'Artificial Intelligence'),
    (cs_college_id, 'هندسة الحاسب', 'Computer Engineering'),
    (cs_college_id, 'الحوسبة السحابية', 'Cloud Computing'),
    (cs_college_id, 'تطوير الألعاب', 'Game Development'),
    (cs_college_id, 'تطوير تطبيقات الجوال', 'Mobile Application Development')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;