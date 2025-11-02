-- إضافة تخصصات كلية الهندسة
INSERT INTO public.general_departments (general_college_id, name, name_en)
SELECT id, 'الهندسة الكهربائية', 'Electrical Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'الهندسة الميكانيكية', 'Mechanical Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'الهندسة المدنية', 'Civil Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'الهندسة الكيميائية', 'Chemical Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'الهندسة الصناعية', 'Industrial Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'هندسة البترول والغاز الطبيعي', 'Petroleum and Natural Gas Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'هندسة التعدين', 'Mining Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'الهندسة البيئية', 'Environmental Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'الهندسة الطبية الحيوية', 'Biomedical Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'هندسة الحاسبات', 'Computer Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'هندسة البرمجيات', 'Software Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
UNION ALL
SELECT id, 'هندسة الشبكات والاتصالات', 'Network and Communication Engineering' FROM public.general_colleges WHERE name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

-- إضافة تخصصات كلية علوم الحاسب
INSERT INTO public.general_departments (general_college_id, name, name_en)
SELECT id, 'علوم الحاسب', 'Computer Science' FROM public.general_colleges WHERE name = 'كلية علوم الحاسب'
UNION ALL
SELECT id, 'نظم المعلومات', 'Information Systems' FROM public.general_colleges WHERE name = 'كلية علوم الحاسب'
UNION ALL
SELECT id, 'تقنية المعلومات', 'Information Technology' FROM public.general_colleges WHERE name = 'كلية علوم الحاسب'
UNION ALL
SELECT id, 'الأمن السيبراني', 'Cybersecurity' FROM public.general_colleges WHERE name = 'كلية علوم الحاسب'
UNION ALL
SELECT id, 'الذكاء الاصطناعي', 'Artificial Intelligence' FROM public.general_colleges WHERE name = 'كلية علوم الحاسب'
UNION ALL
SELECT id, 'علم البيانات', 'Data Science' FROM public.general_colleges WHERE name = 'كلية علوم الحاسب'
ON CONFLICT DO NOTHING;

-- إضافة تخصصات كلية إدارة الأعمال
INSERT INTO public.general_departments (general_college_id, name, name_en)
SELECT id, 'إدارة الأعمال', 'Business Administration' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
UNION ALL
SELECT id, 'المحاسبة', 'Accounting' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
UNION ALL
SELECT id, 'التمويل', 'Finance' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
UNION ALL
SELECT id, 'التسويق', 'Marketing' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
UNION ALL
SELECT id, 'إدارة الموارد البشرية', 'Human Resource Management' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
UNION ALL
SELECT id, 'نظم المعلومات الإدارية', 'Management Information Systems' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
UNION ALL
SELECT id, 'الاقتصاد', 'Economics' FROM public.general_colleges WHERE name = 'كلية إدارة الأعمال'
ON CONFLICT DO NOTHING;

-- إضافة تخصصات كلية الصيدلة
INSERT INTO public.general_departments (general_college_id, name, name_en)
SELECT id, 'الصيدلة الإكلينيكية', 'Clinical Pharmacy' FROM public.general_colleges WHERE name = 'كلية الصيدلة'
UNION ALL
SELECT id, 'الصيدلانيات', 'Pharmaceutics' FROM public.general_colleges WHERE name = 'كلية الصيدلة'
UNION ALL
SELECT id, 'الكيمياء الصيدلية', 'Pharmaceutical Chemistry' FROM public.general_colleges WHERE name = 'كلية الصيدلة'
UNION ALL
SELECT id, 'العقاقير والنباتات الطبية', 'Pharmacognosy' FROM public.general_colleges WHERE name = 'كلية الصيدلة'
UNION ALL
SELECT id, 'علم الأدوية والسموم', 'Pharmacology and Toxicology' FROM public.general_colleges WHERE name = 'كلية الصيدلة'
ON CONFLICT DO NOTHING;