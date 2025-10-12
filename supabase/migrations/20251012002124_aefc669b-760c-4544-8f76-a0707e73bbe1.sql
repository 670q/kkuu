-- جامعة جازان - الكليات والتخصصات
DO $$
DECLARE
  jazan_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO jazan_id FROM universities WHERE name = 'جامعة جازان' LIMIT 1;
  
  IF jazan_id IS NOT NULL THEN
    -- كلية الهندسة وعلوم الحاسب
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = jazan_id AND name = 'كلية الهندسة وعلوم الحاسب') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (jazan_id, 'كلية الهندسة وعلوم الحاسب', 'College of Engineering and Computer Science') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الهندسة الحرارية وتحلية المياه', 'Thermal and Desalination Engineering'),
        (college_id, 'الهندسة الكهربائية', 'Electrical Engineering'),
        (college_id, 'الهندسة الميكانيكية', 'Mechanical Engineering'),
        (college_id, 'الهندسة الصناعية', 'Industrial Engineering'),
        (college_id, 'الهندسة المدنية', 'Civil Engineering'),
        (college_id, 'الهندسة المعمارية', 'Architectural Engineering'),
        (college_id, 'الهندسة الكيميائية', 'Chemical Engineering'),
        (college_id, 'الهندسة الكهربائية والإلكترونية', 'Electrical and Electronic Engineering'),
        (college_id, 'علوم الحاسب', 'Computer Science');
    END IF;
    
    -- كلية الفنون والعلوم الإنسانية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = jazan_id AND name = 'كلية الفنون والعلوم الإنسانية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (jazan_id, 'كلية الفنون والعلوم الإنسانية', 'College of Arts and Humanities') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'اللغة العربية وآدابها', 'Arabic Language and Literature'),
        (college_id, 'اللغات الأجنبية', 'Foreign Languages'),
        (college_id, 'العلوم التربوية', 'Educational Sciences'),
        (college_id, 'الفنون', 'Arts'),
        (college_id, 'العلوم النفسية والسلوكية', 'Psychological and Behavioral Sciences'),
        (college_id, 'العلوم الاجتماعية', 'Social Sciences');
    END IF;
    
    -- الكلية التطبيقية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = jazan_id AND name = 'الكلية التطبيقية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (jazan_id, 'الكلية التطبيقية', 'Applied College') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الأمن السيبراني', 'Cybersecurity'),
        (college_id, 'الإدارة السياحية', 'Tourism Management'),
        (college_id, 'التسويق والتجارة الإلكترونية', 'Marketing and E-Commerce'),
        (college_id, 'إدارة المخاطر والتأمين', 'Risk Management and Insurance'),
        (college_id, 'الوسائط المتعددة وتقنيات الويب', 'Multimedia and Web Technologies');
    END IF;
  END IF;
END $$;

-- جامعة حائل - الكليات والتخصصات
DO $$
DECLARE
  hail_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO hail_id FROM universities WHERE name = 'جامعة حائل' LIMIT 1;
  
  IF hail_id IS NOT NULL THEN
    -- كلية الطب البشري
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = hail_id AND name = 'كلية الطب البشري') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (hail_id, 'كلية الطب البشري', 'College of Medicine') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الطب والجراحة', 'Medicine and Surgery'),
        (college_id, 'الأشعة', 'Radiology'),
        (college_id, 'الأنف والأذن والحنجرة', 'Otolaryngology'),
        (college_id, 'التخدير', 'Anesthesia'),
        (college_id, 'التشريح والأنسجة', 'Anatomy and Histology'),
        (college_id, 'الجراحة العامة', 'General Surgery'),
        (college_id, 'الباطنة', 'Internal Medicine'),
        (college_id, 'الكيمياء الحيوية', 'Biochemistry'),
        (college_id, 'أمراض النساء والولادة', 'Obstetrics and Gynecology'),
        (college_id, 'طب الأطفال', 'Pediatrics'),
        (college_id, 'طب الأسرة والمجتمع', 'Family and Community Medicine');
    END IF;
    
    -- كلية علوم الصحة العامة
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = hail_id AND name = 'كلية علوم الصحة العامة') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (hail_id, 'كلية علوم الصحة العامة', 'College of Public Health Sciences') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'معلوماتية صحية', 'Health Informatics'),
        (college_id, 'صحة عامة', 'Public Health'),
        (college_id, 'إدارة صحية', 'Health Management'),
        (college_id, 'صحة بيئة', 'Environmental Health');
    END IF;
    
    -- كلية علوم وهندسة الحاسب الآلي
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = hail_id AND name = 'كلية علوم وهندسة الحاسب الآلي') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (hail_id, 'كلية علوم وهندسة الحاسب الآلي', 'College of Computer Science and Engineering') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'علوم الحاسب الآلي', 'Computer Science'),
        (college_id, 'هندسة البرمجيات', 'Software Engineering'),
        (college_id, 'هندسة الحاسب الآلي', 'Computer Engineering'),
        (college_id, 'علم البيانات', 'Data Science'),
        (college_id, 'الذكاء الاصطناعي', 'Artificial Intelligence'),
        (college_id, 'هندسة الشبكات والاتصالات', 'Network and Communications Engineering'),
        (college_id, 'أمن المعلومات', 'Information Security');
    END IF;
    
    -- كلية الآداب والفنون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = hail_id AND name = 'كلية الآداب والفنون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (hail_id, 'كلية الآداب والفنون', 'College of Arts and Fine Arts') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'السياحة والآثار', 'Tourism and Archaeology'),
        (college_id, 'اللغة العربية', 'Arabic Language'),
        (college_id, 'اللغة الإنجليزية', 'English Language'),
        (college_id, 'العلوم الاجتماعية', 'Social Sciences'),
        (college_id, 'نظم معلومات جغرافية', 'Geographic Information Systems'),
        (college_id, 'إعلام', 'Media');
    END IF;
    
    -- كلية الشريعة والقانون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = hail_id AND name = 'كلية الشريعة والقانون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (hail_id, 'كلية الشريعة والقانون', 'College of Sharia and Law') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الشريعة', 'Sharia'),
        (college_id, 'القانون', 'Law');
    END IF;
  END IF;
END $$;

-- جامعة الباحة - الكليات والتخصصات
DO $$
DECLARE
  baha_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO baha_id FROM universities WHERE name = 'جامعة الباحة' LIMIT 1;
  
  IF baha_id IS NOT NULL THEN
    -- كلية الطب
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = baha_id AND name = 'كلية الطب') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (baha_id, 'كلية الطب', 'College of Medicine') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الطب الباطني', 'Internal Medicine'),
        (college_id, 'طب الجراحة', 'Surgery'),
        (college_id, 'طب الأطفال', 'Pediatrics'),
        (college_id, 'طب أمراض النساء والتوليد', 'Obstetrics and Gynecology'),
        (college_id, 'طب الأسرة والمجتمع', 'Family and Community Medicine'),
        (college_id, 'علم التشريح', 'Anatomy'),
        (college_id, 'الكيمياء الحيوية', 'Biochemistry'),
        (college_id, 'علم الكائنات الدقيقة', 'Microbiology'),
        (college_id, 'علم الأمراض', 'Pathology'),
        (college_id, 'علم وظائف الأعضاء', 'Physiology'),
        (college_id, 'علم الأدوية', 'Pharmacology');
    END IF;
    
    -- كلية طب الأسنان
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = baha_id AND name = 'كلية طب الأسنان') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (baha_id, 'كلية طب الأسنان', 'College of Dentistry') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'علوم الأسنان الطبية والحيوية', 'Dental Medical and Biological Sciences'),
        (college_id, 'علوم الأسنان الاستعاضية', 'Prosthodontic Sciences'),
        (college_id, 'علوم الأسنان الإصلاحية', 'Restorative Dental Sciences'),
        (college_id, 'تعليم طب الأسنان', 'Dental Education'),
        (college_id, 'علوم الأسنان الوقائية', 'Preventive Dental Sciences');
    END IF;
    
    -- كلية العلوم الطبية التطبيقية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = baha_id AND name = 'كلية العلوم الطبية التطبيقية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (baha_id, 'كلية العلوم الطبية التطبيقية', 'College of Applied Medical Sciences') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'طب المختبرات', 'Laboratory Medicine'),
        (college_id, 'صحة الفم والأسنان', 'Oral and Dental Health'),
        (college_id, 'التمريض', 'Nursing'),
        (college_id, 'الصحة العامة', 'Public Health'),
        (college_id, 'البصريات', 'Optometry'),
        (college_id, 'الأشعة التشخيصية', 'Diagnostic Radiology'),
        (college_id, 'التأهيل الطبي', 'Medical Rehabilitation'),
        (college_id, 'علم النفس الإكلينيكي', 'Clinical Psychology'),
        (college_id, 'العلوم الطبية الأساسية', 'Basic Medical Sciences');
    END IF;
    
    -- كلية الحاسبات والمعلومات
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = baha_id AND name = 'كلية الحاسبات والمعلومات') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (baha_id, 'كلية الحاسبات والمعلومات', 'College of Computers and Information') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'علوم الكمبيوتر', 'Computer Science'),
        (college_id, 'نظم المعلومات الحاسوبية', 'Computer Information Systems'),
        (college_id, 'تكنولوجيا المعلومات', 'Information Technology'),
        (college_id, 'هندسة البرمجيات', 'Software Engineering');
    END IF;
    
    -- كلية الآداب والعلوم الإنسانية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = baha_id AND name = 'كلية الآداب والعلوم الإنسانية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (baha_id, 'كلية الآداب والعلوم الإنسانية', 'College of Arts and Humanities') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الدراسات الإسلامية', 'Islamic Studies'),
        (college_id, 'اللغة العربية', 'Arabic Language'),
        (college_id, 'التاريخ', 'History'),
        (college_id, 'اللغات الأجنبية', 'Foreign Languages');
    END IF;
    
    -- كلية الشريعة والقانون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = baha_id AND name = 'كلية الشريعة والقانون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (baha_id, 'كلية الشريعة والقانون', 'College of Sharia and Law') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الشريعة', 'Sharia'),
        (college_id, 'الدراسات الإسلامية', 'Islamic Studies'),
        (college_id, 'القانون', 'Law');
    END IF;
  END IF;
END $$;