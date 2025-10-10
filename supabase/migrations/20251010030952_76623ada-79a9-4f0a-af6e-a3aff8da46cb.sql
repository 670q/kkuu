-- إضافة الكليات والأقسام للجامعات الأخرى

DO $$
DECLARE
  v_university_id UUID;
  v_college_id UUID;
BEGIN
  
  -- جامعة الملك عبد العزيز
  SELECT id INTO v_university_id FROM universities WHERE name = 'جامعة الملك عبد العزيز' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    -- إضافة كليات جامعة الملك عبد العزيز إذا لم تكن موجودة
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الطب', 'Faculty of Medicine'),
      (v_university_id, 'كلية الهندسة', 'Faculty of Engineering'),
      (v_university_id, 'كلية الاقتصاد والإدارة', 'Faculty of Economics and Administration'),
      (v_university_id, 'كلية العلوم', 'Faculty of Science'),
      (v_university_id, 'كلية الآداب والعلوم الإنسانية', 'Faculty of Arts and Humanities')
    ON CONFLICT DO NOTHING;
    
    -- إضافة تخصصات كلية الطب
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الطب' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الطب البشري', 'Medicine'),
        (v_college_id, 'الدراسات الإكلينيكية العليا', 'Advanced Clinical Studies'),
        (v_college_id, 'التمريض', 'Nursing'),
        (v_college_id, 'الصيدلة', 'Pharmacy'),
        (v_college_id, 'علوم الأشعة والتصوير الطبي', 'Radiology and Medical Imaging'),
        (v_college_id, 'المختبرات الطبية', 'Medical Laboratories')
      ON CONFLICT DO NOTHING;
    END IF;
    
    -- إضافة تخصصات كلية الهندسة
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الهندسة' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الهندسة المدنية', 'Civil Engineering'),
        (v_college_id, 'الهندسة الكهربائية', 'Electrical Engineering'),
        (v_college_id, 'الهندسة الميكانيكية', 'Mechanical Engineering'),
        (v_college_id, 'هندسة الإنتاج والتصميم', 'Production and Design Engineering'),
        (v_college_id, 'هندسة التعدين', 'Mining Engineering'),
        (v_college_id, 'الهندسة النووية', 'Nuclear Engineering'),
        (v_college_id, 'الهندسة الصناعية', 'Industrial Engineering'),
        (v_college_id, 'هندسة الطيران', 'Aerospace Engineering'),
        (v_college_id, 'الهندسة الكيميائية', 'Chemical Engineering')
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- جامعة الإمام
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%الإمام%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الشريعة', 'Faculty of Sharia'),
      (v_university_id, 'كلية أصول الدين', 'Faculty of Usul al-Din'),
      (v_university_id, 'كلية الدعوة والإعلام', 'Faculty of Da''wah and Media'),
      (v_university_id, 'كلية اللغة العربية', 'Faculty of Arabic Language'),
      (v_university_id, 'كلية العلوم الاجتماعية', 'Faculty of Social Sciences')
    ON CONFLICT DO NOTHING;
    
    -- تخصصات كلية الشريعة
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الشريعة' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الفقه', 'Fiqh'),
        (v_college_id, 'السياسة الشرعية', 'Islamic Politics'),
        (v_college_id, 'القضاء', 'Judiciary'),
        (v_college_id, 'الأنظمة', 'Law'),
        (v_college_id, 'أصول الفقه', 'Usul al-Fiqh')
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- جامعة الأميرة نورة بنت عبد الرحمن
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%نورة%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الطب', 'Faculty of Medicine'),
      (v_university_id, 'كلية الصيدلة', 'Faculty of Pharmacy'),
      (v_university_id, 'كلية التمريض', 'Faculty of Nursing'),
      (v_university_id, 'كلية علوم الحاسب والمعلومات', 'Faculty of Computer and Information Sciences'),
      (v_university_id, 'كلية الإدارة والأعمال', 'Faculty of Management and Business')
    ON CONFLICT DO NOTHING;
  END IF;

  -- جامعة الملك فهد للبترول والمعادن
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%فهد%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية علوم وهندسة الحاسب', 'College of Computer Sciences and Engineering'),
      (v_university_id, 'كلية الهندسة', 'College of Engineering'),
      (v_university_id, 'كلية العلوم', 'College of Sciences'),
      (v_university_id, 'كلية إدارة الأعمال', 'College of Business Administration')
    ON CONFLICT DO NOTHING;
    
    -- تخصصات كلية علوم وهندسة الحاسب
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name LIKE '%حاسب%' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'علوم الحاسب', 'Computer Science'),
        (v_college_id, 'هندسة الحاسب', 'Computer Engineering'),
        (v_college_id, 'هندسة البرمجيات', 'Software Engineering'),
        (v_college_id, 'نظم المعلومات', 'Information Systems'),
        (v_college_id, 'الأمن السيبراني', 'Cybersecurity')
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- جامعة الملك خالد
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%خالد%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الطب', 'Faculty of Medicine'),
      (v_university_id, 'كلية الهندسة', 'Faculty of Engineering'),
      (v_university_id, 'كلية الشريعة وأصول الدين', 'Faculty of Sharia and Usul al-Din'),
      (v_university_id, 'كلية العلوم الإنسانية', 'Faculty of Humanities'),
      (v_university_id, 'كلية العلوم', 'Faculty of Science')
    ON CONFLICT DO NOTHING;
  END IF;

  -- جامعة القصيم
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%القصيم%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الطب', 'Faculty of Medicine'),
      (v_university_id, 'كلية طب الأسنان', 'Faculty of Dentistry'),
      (v_university_id, 'كلية الصيدلة', 'Faculty of Pharmacy'),
      (v_university_id, 'كلية الهندسة', 'Faculty of Engineering'),
      (v_university_id, 'كلية العلوم', 'Faculty of Science'),
      (v_university_id, 'كلية الحاسب الآلي', 'Faculty of Computer Science'),
      (v_university_id, 'كلية الشريعة', 'Faculty of Sharia'),
      (v_university_id, 'كلية اللغة العربية والدراسات الاجتماعية', 'Faculty of Arabic Language and Social Studies'),
      (v_university_id, 'كلية الاقتصاد والإدارة', 'Faculty of Economics and Administration')
    ON CONFLICT DO NOTHING;
    
    -- تخصصات كلية الطب
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الطب' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الطب البشري', 'Medicine'),
        (v_college_id, 'الجراحة', 'Surgery'),
        (v_college_id, 'الباطنة', 'Internal Medicine'),
        (v_college_id, 'طب الأطفال', 'Pediatrics'),
        (v_college_id, 'النساء والولادة', 'Obstetrics and Gynecology'),
        (v_college_id, 'الأشعة', 'Radiology'),
        (v_college_id, 'التخدير', 'Anesthesia')
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- جامعة الطائف
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%الطائف%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الطب', 'Faculty of Medicine'),
      (v_university_id, 'كلية الصيدلة', 'Faculty of Pharmacy'),
      (v_university_id, 'كلية طب الأسنان', 'Faculty of Dentistry'),
      (v_university_id, 'كلية العلوم الطبية التطبيقية', 'Faculty of Applied Medical Sciences'),
      (v_university_id, 'كلية الهندسة', 'Faculty of Engineering'),
      (v_university_id, 'كلية الحاسبات وتقنية المعلومات', 'Faculty of Computers and Information Technology')
    ON CONFLICT DO NOTHING;
    
    -- تخصصات كلية الطب
    SELECT id INTO v_college_id FROM colleges WHERE university_id = v_university_id AND name = 'كلية الطب' LIMIT 1;
    IF v_college_id IS NOT NULL THEN
      INSERT INTO departments (college_id, name, name_en) VALUES
        (v_college_id, 'الطب البشري', 'Medicine'),
        (v_college_id, 'التشريح', 'Anatomy'),
        (v_college_id, 'علم وظائف الأعضاء', 'Physiology'),
        (v_college_id, 'الكيمياء الحيوية', 'Biochemistry'),
        (v_college_id, 'علم الأمراض', 'Pathology'),
        (v_college_id, 'علم الأدوية', 'Pharmacology'),
        (v_college_id, 'علم الأحياء الدقيقة', 'Microbiology')
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- جامعة أم القرى
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%أم القرى%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    -- إضافة المزيد من الكليات
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الطب', 'Faculty of Medicine'),
      (v_university_id, 'كلية العلوم التطبيقية', 'Faculty of Applied Sciences'),
      (v_university_id, 'كلية الهندسة والعمارة الإسلامية', 'Faculty of Engineering and Islamic Architecture'),
      (v_university_id, 'كلية علوم الحاسب', 'Faculty of Computer Science')
    ON CONFLICT DO NOTHING;
  END IF;

  -- جامعة جدة
  SELECT id INTO v_university_id FROM universities WHERE name LIKE '%جدة%' LIMIT 1;
  IF v_university_id IS NOT NULL THEN
    INSERT INTO colleges (university_id, name, name_en) VALUES
      (v_university_id, 'كلية الأعمال', 'College of Business'),
      (v_university_id, 'كلية علوم وهندسة الحاسب', 'College of Computer Science and Engineering'),
      (v_university_id, 'كلية الهندسة', 'College of Engineering'),
      (v_university_id, 'كلية العلوم', 'College of Science'),
      (v_university_id, 'كلية التصاميم والفنون', 'College of Design and Arts')
    ON CONFLICT DO NOTHING;
  END IF;

END $$;