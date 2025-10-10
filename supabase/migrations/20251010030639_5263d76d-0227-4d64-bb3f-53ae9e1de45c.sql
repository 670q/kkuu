-- إضافة الأقسام (التخصصات) للكليات في جامعة الملك سعود

-- أولاً: نحتاج للحصول على معرفات الجامعة والكليات
-- سنقوم بإضافة الأقسام لكلية الطب

DO $$
DECLARE
  v_university_id UUID;
  v_college_id UUID;
BEGIN
  -- الحصول على معرف جامعة الملك سعود
  SELECT id INTO v_university_id FROM universities WHERE name = 'جامعة الملك سعود' LIMIT 1;
  
  IF v_university_id IS NOT NULL THEN
    -- كلية الطب
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الطب' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الطب البشري', 'Medicine'),
        (v_college_id, 'طب الأسنان', 'Dentistry'),
        (v_college_id, 'الصيدلة السريرية', 'Clinical Pharmacy'),
        (v_college_id, 'التمريض', 'Nursing'),
        (v_college_id, 'المختبرات الطبية', 'Medical Laboratories'),
        (v_college_id, 'الأشعة', 'Radiology'),
        (v_college_id, 'علوم التأهيل الطبي', 'Rehabilitation Sciences'),
        (v_college_id, 'علوم التخدير', 'Anesthesia'),
        (v_college_id, 'العلوم الطبية التطبيقية', 'Applied Medical Sciences'),
        (v_college_id, 'الصحة العامة', 'Public Health'),
        (v_college_id, 'علوم الأسنان التطبيقية', 'Applied Dental Sciences'),
        (v_college_id, 'علوم طب الأسنان', 'Dental Sciences'),
        (v_college_id, 'تقنية المعلومات الصحية', 'Health Information Technology'),
        (v_college_id, 'إدارة المعلومات الصحية', 'Health Information Management'),
        (v_college_id, 'علوم المختبرات الإكلينيكية', 'Clinical Laboratory Sciences'),
        (v_college_id, 'علوم الأشعة', 'Radiological Sciences'),
        (v_college_id, 'علوم التمريض', 'Nursing Sciences'),
        (v_college_id, 'علوم التأهيل', 'Rehabilitation Sciences'),
        (v_college_id, 'علوم التغذية السريرية', 'Clinical Nutrition'),
        (v_college_id, 'علوم صحة الفم والأسنان', 'Oral and Dental Health'),
        (v_college_id, 'علوم الصحة', 'Health Sciences'),
        (v_college_id, 'تقنية الأسنان', 'Dental Technology'),
        (v_college_id, 'صحة الفم', 'Oral Health')
      ON CONFLICT DO NOTHING;
    END IF;
    
    -- كلية العلوم الشرعية
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name LIKE '%الشريعة%' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'علوم القرآن الكريم', 'Quranic Sciences'),
        (v_college_id, 'الدراسات الإسلامية المعاصرة', 'Contemporary Islamic Studies'),
        (v_college_id, 'الفقه', 'Fiqh'),
        (v_college_id, 'الشريعة', 'Islamic Law'),
        (v_college_id, 'الدراسات القضائية', 'Judicial Studies'),
        (v_college_id, 'السياسة الشرعية', 'Islamic Politics'),
        (v_college_id, 'أصول الفقه', 'Usul al-Fiqh'),
        (v_college_id, 'الثقافة الإسلامية', 'Islamic Culture'),
        (v_college_id, 'التفسير وعلوم القرآن', 'Tafsir and Quranic Sciences'),
        (v_college_id, 'الحديث وعلومه', 'Hadith Studies'),
        (v_college_id, 'العقيدة والدعوة', 'Aqeedah and Dawah'),
        (v_college_id, 'المعاملات والاقتصاد الإسلامي', 'Islamic Economics')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية الهندسة
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الهندسة' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الهندسة الكهربائية', 'Electrical Engineering'),
        (v_college_id, 'الهندسة الميكانيكية', 'Mechanical Engineering'),
        (v_college_id, 'الهندسة المدنية', 'Civil Engineering'),
        (v_college_id, 'الهندسة الكيميائية', 'Chemical Engineering'),
        (v_college_id, 'هندسة البترول', 'Petroleum Engineering'),
        (v_college_id, 'الهندسة الصناعية', 'Industrial Engineering'),
        (v_college_id, 'هندسة الطيران', 'Aerospace Engineering'),
        (v_college_id, 'هندسة الحاسب', 'Computer Engineering'),
        (v_college_id, 'الهندسة النووية', 'Nuclear Engineering'),
        (v_college_id, 'هندسة المواد', 'Materials Engineering'),
        (v_college_id, 'الهندسة المعمارية', 'Architecture'),
        (v_college_id, 'هندسة التعدين', 'Mining Engineering'),
        (v_college_id, 'هندسة البيئة', 'Environmental Engineering'),
        (v_college_id, 'هندسة الاتصالات', 'Communications Engineering'),
        (v_college_id, 'هندسة الإلكترونيات', 'Electronics Engineering')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية إدارة الأعمال
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name LIKE '%إدارة%أعمال%' OR name LIKE '%الأعمال%' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'إدارة الأعمال', 'Business Administration'),
        (v_college_id, 'المحاسبة', 'Accounting'),
        (v_college_id, 'المالية', 'Finance'),
        (v_college_id, 'التسويق', 'Marketing'),
        (v_college_id, 'نظم المعلومات الإدارية', 'Management Information Systems'),
        (v_college_id, 'الإدارة العامة', 'Public Administration'),
        (v_college_id, 'الموارد البشرية', 'Human Resources'),
        (v_college_id, 'ريادة الأعمال', 'Entrepreneurship'),
        (v_college_id, 'إدارة الموارد', 'Resource Management'),
        (v_college_id, 'الاقتصاد', 'Economics')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية علوم الحاسب والمعلومات
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND (name LIKE '%حاسب%' OR name LIKE '%الحاسوب%') LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'علوم الحاسب', 'Computer Science'),
        (v_college_id, 'هندسة البرمجيات', 'Software Engineering'),
        (v_college_id, 'نظم المعلومات', 'Information Systems'),
        (v_college_id, 'تقنية المعلومات', 'Information Technology'),
        (v_college_id, 'الذكاء الاصطناعي', 'Artificial Intelligence'),
        (v_college_id, 'أمن المعلومات', 'Information Security'),
        (v_college_id, 'الشبكات', 'Networks'),
        (v_college_id, 'علم البيانات', 'Data Science'),
        (v_college_id, 'تحليل البيانات', 'Data Analytics'),
        (v_college_id, 'هندسة الحاسوب', 'Computer Engineering'),
        (v_college_id, 'تقنيات الويب', 'Web Technologies'),
        (v_college_id, 'الألعاب الرقمية', 'Digital Games'),
        (v_college_id, 'تطبيقات الجوال', 'Mobile Applications'),
        (v_college_id, 'الحوسبة السحابية', 'Cloud Computing'),
        (v_college_id, 'إنترنت الأشياء', 'Internet of Things'),
        (v_college_id, 'الأمن السيبراني', 'Cybersecurity'),
        (v_college_id, 'هندسة البيانات', 'Data Engineering'),
        (v_college_id, 'الحوسبة الكمية', 'Quantum Computing'),
        (v_college_id, 'التعلم الآلي', 'Machine Learning'),
        (v_college_id, 'تكنولوجيا المعلومات التطبيقية', 'Applied Information Technology')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية العلوم
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية العلوم' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الفيزياء', 'Physics'),
        (v_college_id, 'الكيمياء', 'Chemistry'),
        (v_college_id, 'الأحياء', 'Biology'),
        (v_college_id, 'الرياضيات', 'Mathematics'),
        (v_college_id, 'الإحصاء', 'Statistics'),
        (v_college_id, 'الجيولوجيا', 'Geology'),
        (v_college_id, 'علم الفلك', 'Astronomy'),
        (v_college_id, 'الكيمياء الحيوية', 'Biochemistry'),
        (v_college_id, 'علوم البيئة', 'Environmental Sciences'),
        (v_college_id, 'الفيزياء الطبية', 'Medical Physics')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية العلوم الصحية
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name LIKE '%صحية%' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'علوم التأهيل', 'Rehabilitation Sciences'),
        (v_college_id, 'التغذية السريرية', 'Clinical Nutrition'),
        (v_college_id, 'العلاج الطبيعي', 'Physical Therapy'),
        (v_college_id, 'علوم المختبرات', 'Laboratory Sciences'),
        (v_college_id, 'العلاج التنفسي', 'Respiratory Therapy'),
        (v_college_id, 'صحة البيئة', 'Environmental Health'),
        (v_college_id, 'علوم الأشعة', 'Radiology Sciences'),
        (v_college_id, 'التثقيف الصحي', 'Health Education'),
        (v_college_id, 'إدارة الخدمات الصحية', 'Health Services Management'),
        (v_college_id, 'الصحة العامة', 'Public Health'),
        (v_college_id, 'الوبائيات', 'Epidemiology'),
        (v_college_id, 'الصحة المهنية', 'Occupational Health'),
        (v_college_id, 'الإرشاد الصحي', 'Health Counseling'),
        (v_college_id, 'تعزيز الصحة', 'Health Promotion'),
        (v_college_id, 'علوم صحة المجتمع', 'Community Health Sciences')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية التربية
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية التربية' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'المناهج وطرق التدريس', 'Curriculum and Instruction'),
        (v_college_id, 'الإدارة التربوية', 'Educational Administration'),
        (v_college_id, 'علم النفس', 'Psychology'),
        (v_college_id, 'التربية الخاصة', 'Special Education'),
        (v_college_id, 'تقنيات التعليم', 'Educational Technology'),
        (v_college_id, 'الطفولة المبكرة', 'Early Childhood'),
        (v_college_id, 'الإرشاد النفسي', 'Psychological Counseling'),
        (v_college_id, 'أصول التربية', 'Foundations of Education'),
        (v_college_id, 'التربية البدنية', 'Physical Education'),
        (v_college_id, 'التربية الفنية', 'Art Education'),
        (v_college_id, 'التربية الموسيقية', 'Music Education')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية الآداب
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name LIKE '%الآداب%' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'اللغة العربية', 'Arabic Language'),
        (v_college_id, 'اللغة الإنجليزية', 'English Language'),
        (v_college_id, 'التاريخ', 'History'),
        (v_college_id, 'الجغرافيا', 'Geography'),
        (v_college_id, 'علم الاجتماع', 'Sociology'),
        (v_college_id, 'الخدمة الاجتماعية', 'Social Work'),
        (v_college_id, 'علم المكتبات', 'Library Science'),
        (v_college_id, 'الإعلام', 'Media'),
        (v_college_id, 'الصحافة', 'Journalism'),
        (v_college_id, 'الفلسفة', 'Philosophy')
      ON CONFLICT DO NOTHING;
    END IF;

    -- كلية السياحة والآثار
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND (name LIKE '%سياحة%' OR name LIKE '%آثار%') LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الإرشاد السياحي', 'Tourism Guidance'),
        (v_college_id, 'إدارة الفنادق', 'Hotel Management'),
        (v_college_id, 'إدارة الفعاليات والمؤتمرات', 'Event and Conference Management'),
        (v_college_id, 'إدارة المتاحف', 'Museum Management'),
        (v_college_id, 'الآثار والحضارات', 'Archaeology and Civilizations')
      ON CONFLICT DO NOTHING;
    END IF;

  END IF;
END $$;