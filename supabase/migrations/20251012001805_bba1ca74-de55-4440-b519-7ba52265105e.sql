-- إضافة الكليات والتخصصات لجامعة الملك سعود والملك عبدالعزيز والملك فيصل

-- جامعة الملك سعود - الكليات الناقصة
DO $$
DECLARE
  ksu_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO ksu_id FROM universities WHERE name = 'جامعة الملك سعود' LIMIT 1;
  
  IF ksu_id IS NOT NULL THEN
    -- كلية الفنون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = ksu_id AND name = 'كلية الفنون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (ksu_id, 'كلية الفنون', 'College of Arts') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الفنون البصرية', 'Visual Arts'),
        (college_id, 'الفنون الأدائية', 'Performing Arts'),
        (college_id, 'التصميم', 'Design'),
        (college_id, 'المسرح', 'Theater'),
        (college_id, 'التصميم الجرافيكي', 'Graphic Design'),
        (college_id, 'الفنون السينمائية', 'Cinematic Arts');
    END IF;
    
    -- كلية الأمير سلطان بن عبدالعزيز للخدمات الطبية الطارئة
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = ksu_id AND name = 'كلية الأمير سلطان بن عبدالعزيز للخدمات الطبية الطارئة') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (ksu_id, 'كلية الأمير سلطان بن عبدالعزيز للخدمات الطبية الطارئة', 'Prince Sultan bin Abdulaziz College for Emergency Medical Services') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الخدمات الطبية الطارئة', 'Emergency Medical Services');
    END IF;
  END IF;
END $$;

-- جامعة الملك عبدالعزيز - التخصصات الإضافية
DO $$
DECLARE
  kau_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO kau_id FROM universities WHERE name = 'جامعة الملك عبدالعزيز' LIMIT 1;
  
  IF kau_id IS NOT NULL THEN
    -- كلية الطب - التخصصات الإضافية
    SELECT id INTO college_id FROM colleges WHERE university_id = kau_id AND name = 'كلية الطب' LIMIT 1;
    IF college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en)
      SELECT * FROM (VALUES
        (college_id, 'الأشعة', 'Radiology'),
        (college_id, 'الأحياء الدقيقة', 'Microbiology'),
        (college_id, 'أمراض النساء والولادة', 'Obstetrics and Gynecology'),
        (college_id, 'الأنف والأذن والحنجرة', 'Otolaryngology'),
        (college_id, 'التخدير والعناية المركزة', 'Anesthesia and Intensive Care'),
        (college_id, 'طب الأسرة والمجتمع', 'Family and Community Medicine'),
        (college_id, 'الطب الشرعي والسموم', 'Forensic Medicine and Toxicology'),
        (college_id, 'التشريح', 'Anatomy'),
        (college_id, 'الطب الباطني', 'Internal Medicine'),
        (college_id, 'الجراحة', 'Surgery'),
        (college_id, 'الطفيليات الطبية', 'Medical Parasitology'),
        (college_id, 'علم الأمراض', 'Pathology'),
        (college_id, 'الأمراض الوراثية', 'Genetic Diseases'),
        (college_id, 'علم الأدوية', 'Pharmacology'),
        (college_id, 'طب العيون', 'Ophthalmology'),
        (college_id, 'طب العظام', 'Orthopedics'),
        (college_id, 'المسالك البولية', 'Urology'),
        (college_id, 'الكيمياء الحيوية السريرية', 'Clinical Biochemistry')
      ) AS v(college_id, name, name_en)
      WHERE NOT EXISTS (
        SELECT 1 FROM departments WHERE departments.college_id = v.college_id AND departments.name = v.name
      );
    END IF;
    
    -- كلية طب الأسنان - التخصصات الإضافية
    SELECT id INTO college_id FROM colleges WHERE university_id = kau_id AND name = 'كلية طب الأسنان' LIMIT 1;
    IF college_id IS NOT NULL THEN
      IF NOT EXISTS (SELECT 1 FROM departments WHERE college_id = college_id AND name = 'جراحة الفم والأسنان') THEN
        INSERT INTO departments (college_id, name, name_en) VALUES
          (college_id, 'جراحة الفم والأسنان', 'Oral and Dental Surgery');
      END IF;
    END IF;
    
    -- معهد السياحة
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kau_id AND name = 'معهد السياحة') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kau_id, 'معهد السياحة', 'Tourism Institute') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'السياحة والسفر', 'Tourism and Travel'),
        (college_id, 'الضيافة والفندقة', 'Hospitality and Hotel Management');
    END IF;
  END IF;
END $$;