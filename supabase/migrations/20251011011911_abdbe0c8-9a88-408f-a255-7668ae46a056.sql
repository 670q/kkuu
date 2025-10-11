-- حذف التكرارات في الكليات أولاً
DELETE FROM colleges a USING colleges b
WHERE a.id > b.id 
AND a.name = b.name 
AND a.university_id = b.university_id;

-- إضافة التخصصات لجامعة الملك عبد العزيز
-- كلية العلوم الصحية
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'العلاج الطبيعي', 'Physical Therapy'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الملك عبد العزيز' AND c.name = 'كلية العلوم الصحية'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'التغذية الإكلينيكية', 'Clinical Nutrition'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الملك عبد العزيز' AND c.name = 'كلية العلوم الصحية'
ON CONFLICT DO NOTHING;

-- كلية الهندسة
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الهندسة المدنية', 'Civil Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الملك عبد العزيز' AND c.name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الهندسة الكهربائية', 'Electrical Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الملك عبد العزيز' AND c.name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الهندسة الميكانيكية', 'Mechanical Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الملك عبد العزيز' AND c.name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

-- إضافة التخصصات لجامعة الإمام محمد بن سعود الإسلامية
-- كلية الشريعة
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الفقه', 'Islamic Jurisprudence'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية الشريعة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'أصول الفقه', 'Principles of Jurisprudence'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية الشريعة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'السياسة الشرعية', 'Sharia Policy'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية الشريعة'
ON CONFLICT DO NOTHING;

-- كلية الدعوة والإعلام
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الدعوة', 'Islamic Call'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية الدعوة والإعلام'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الإعلام', 'Media'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية الدعوة والإعلام'
ON CONFLICT DO NOTHING;

-- كلية اللغة العربية
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'النحو والصرف', 'Grammar and Morphology'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية اللغة العربية'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الأدب', 'Literature'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الإمام محمد بن سعود الإسلامية' AND c.name = 'كلية اللغة العربية'
ON CONFLICT DO NOTHING;

-- إضافة التخصصات لجامعة الأميرة نورة بنت عبد الرحمن
-- كلية الإدارة والأعمال
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'إدارة الأعمال', 'Business Administration'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية الإدارة والأعمال'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'التسويق', 'Marketing'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية الإدارة والأعمال'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'المحاسبة', 'Accounting'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية الإدارة والأعمال'
ON CONFLICT DO NOTHING;

-- كلية التمريض
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'التمريض العام', 'General Nursing'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية التمريض'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'تمريض صحة المجتمع', 'Community Health Nursing'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية التمريض'
ON CONFLICT DO NOTHING;

-- كلية علوم الحاسب
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'علوم الحاسب', 'Computer Science'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية علوم الحاسب والمعلومات'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'نظم المعلومات', 'Information Systems'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية علوم الحاسب والمعلومات'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'هندسة البرمجيات', 'Software Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة الأميرة نورة بنت عبد الرحمن' AND c.name = 'كلية علوم الحاسب والمعلومات'
ON CONFLICT DO NOTHING;

-- إضافة التخصصات لجامعة أم القرى
-- كلية الطب
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الطب البشري', 'Medicine'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الطب'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الجراحة', 'Surgery'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الطب'
ON CONFLICT DO NOTHING;

-- كلية الهندسة
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الهندسة الكهربائية', 'Electrical Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الهندسة المدنية', 'Civil Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الهندسة الصناعية', 'Industrial Engineering'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الهندسة'
ON CONFLICT DO NOTHING;

-- كلية الشريعة
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'الفقه', 'Islamic Jurisprudence'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الشريعة'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'أصول الفقه', 'Principles of Jurisprudence'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية الشريعة'
ON CONFLICT DO NOTHING;

-- كلية التربية
INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'المناهج وطرق التدريس', 'Curriculum and Instruction'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية التربية'
ON CONFLICT DO NOTHING;

INSERT INTO departments (college_id, name, name_en) 
SELECT c.id, 'علم النفس التربوي', 'Educational Psychology'
FROM colleges c 
JOIN universities u ON c.university_id = u.id
WHERE u.name = 'جامعة أم القرى' AND c.name = 'كلية التربية'
ON CONFLICT DO NOTHING;