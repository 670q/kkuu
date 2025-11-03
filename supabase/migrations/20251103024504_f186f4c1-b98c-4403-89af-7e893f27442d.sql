-- إضافة تخصصات كلية العلوم
DO $$
DECLARE
  science_college_id UUID;
BEGIN
  SELECT id INTO science_college_id FROM public.general_colleges WHERE name = 'كلية العلوم' LIMIT 1;
  
  IF science_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (science_college_id, 'الرياضيات', 'Mathematics'),
    (science_college_id, 'الفيزياء', 'Physics'),
    (science_college_id, 'الكيمياء', 'Chemistry'),
    (science_college_id, 'الأحياء', 'Biology'),
    (science_college_id, 'الجيولوجيا', 'Geology'),
    (science_college_id, 'الفلك', 'Astronomy'),
    (science_college_id, 'الإحصاء', 'Statistics'),
    (science_college_id, 'الكيمياء الحيوية', 'Biochemistry'),
    (science_college_id, 'الأحياء الدقيقة', 'Microbiology'),
    (science_college_id, 'النبات', 'Botany'),
    (science_college_id, 'الحيوان', 'Zoology'),
    (science_college_id, 'الرياضيات التطبيقية', 'Applied Mathematics'),
    (science_college_id, 'الفيزياء التطبيقية', 'Applied Physics'),
    (science_college_id, 'الكيمياء التطبيقية', 'Applied Chemistry'),
    (science_college_id, 'علم الحاسوب', 'Computer Science'),
    (science_college_id, 'العلوم البيئية', 'Environmental Sciences')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;

-- إضافة تخصصات كلية الآداب
DO $$
DECLARE
  arts_college_id UUID;
BEGIN
  SELECT id INTO arts_college_id FROM public.general_colleges WHERE name = 'كلية الآداب' LIMIT 1;
  
  IF arts_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (arts_college_id, 'اللغة العربية', 'Arabic Language'),
    (arts_college_id, 'اللغة الإنجليزية', 'English Language'),
    (arts_college_id, 'التاريخ', 'History'),
    (arts_college_id, 'الجغرافيا', 'Geography'),
    (arts_college_id, 'علم الاجتماع', 'Sociology'),
    (arts_college_id, 'علم النفس', 'Psychology'),
    (arts_college_id, 'الفلسفة', 'Philosophy'),
    (arts_college_id, 'اللغات الشرقية', 'Oriental Languages'),
    (arts_college_id, 'اللغة الفرنسية', 'French Language'),
    (arts_college_id, 'المكتبات والمعلومات', 'Library and Information Science'),
    (arts_college_id, 'الخدمة الاجتماعية', 'Social Work'),
    (arts_college_id, 'الدراسات الإسلامية', 'Islamic Studies'),
    (arts_college_id, 'الآثار', 'Archaeology')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;