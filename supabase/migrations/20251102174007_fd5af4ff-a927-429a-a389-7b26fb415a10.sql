-- إضافة المزيد من الكليات العامة
INSERT INTO public.general_colleges (name, name_en) VALUES
('كلية علوم الحاسب', 'College of Computer Science'),
('كلية إدارة الأعمال', 'College of Business Administration'),
('كلية العلوم', 'College of Science'),
('كلية الآداب', 'College of Arts'),
('كلية التربية', 'College of Education'),
('كلية الشريعة', 'College of Sharia'),
('كلية اللغات والترجمة', 'College of Languages and Translation'),
('كلية السياحة والآثار', 'College of Tourism and Archaeology'),
('كلية الزراعة', 'College of Agriculture'),
('كلية علوم الأغذية والزراعة', 'College of Food and Agriculture Sciences'),
('كلية الحقوق', 'College of Law'),
('كلية الإعلام والاتصال', 'College of Media and Communication'),
('كلية التصاميم والفنون', 'College of Design and Arts'),
('كلية الرياضة', 'College of Sport Sciences'),
('كلية الدراسات التطبيقية', 'College of Applied Studies'),
('كلية المجتمع', 'Community College')
ON CONFLICT (name) DO NOTHING;

-- إضافة تخصصات كلية الطب
INSERT INTO public.general_departments (general_college_id, name, name_en)
SELECT id, 'الطب والجراحة', 'Medicine and Surgery' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الطب الباطني', 'Internal Medicine' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الجراحة العامة', 'General Surgery' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'طب الأطفال', 'Pediatrics' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'النساء والولادة', 'Obstetrics and Gynecology' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'طب العيون', 'Ophthalmology' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الأنف والأذن والحنجرة', 'ENT' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'طب الأسرة والمجتمع', 'Family and Community Medicine' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'التشريح', 'Anatomy' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'علم الأمراض', 'Pathology' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'علم الأدوية والسموم', 'Pharmacology and Toxicology' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الأحياء الدقيقة', 'Microbiology' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الكيمياء الحيوية الطبية', 'Medical Biochemistry' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'طب الطوارئ', 'Emergency Medicine' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'طب التخدير والعناية المركزة', 'Anesthesia and Intensive Care' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الأشعة التشخيصية', 'Diagnostic Radiology' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الطب النفسي', 'Psychiatry' FROM public.general_colleges WHERE name = 'كلية الطب'
UNION ALL
SELECT id, 'الطب البشري', 'Human Medicine' FROM public.general_colleges WHERE name = 'كلية الطب'
ON CONFLICT DO NOTHING;