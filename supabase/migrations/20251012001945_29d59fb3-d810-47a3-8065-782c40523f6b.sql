-- جامعة الملك فيصل - الكليات والتخصصات
DO $$
DECLARE
  kfu_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO kfu_id FROM universities WHERE name = 'جامعة الملك فيصل' LIMIT 1;
  
  IF kfu_id IS NOT NULL THEN
    -- كلية العلوم الزراعية والأغذية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kfu_id AND name = 'كلية العلوم الزراعية والأغذية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kfu_id, 'كلية العلوم الزراعية والأغذية', 'College of Agricultural and Food Sciences') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الأعمال الزراعية وعلوم المستهلك', 'Agribusiness and Consumer Sciences'),
        (college_id, 'الإنتاج الحيواني والسمكي', 'Animal and Fish Production'),
        (college_id, 'البيئة والمصادر الطبيعية الزراعية', 'Environment and Agricultural Natural Resources'),
        (college_id, 'زراعة الأراضي القاحلة', 'Arid Land Agriculture'),
        (college_id, 'التقنية الحيوية الزراعية', 'Agricultural Biotechnology'),
        (college_id, 'هندسة النظم الزراعية', 'Agricultural Systems Engineering'),
        (college_id, 'علوم الغذاء والتغذية', 'Food Science and Nutrition');
    END IF;
    
    -- كلية الطب البيطري
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kfu_id AND name = 'كلية الطب البيطري') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kfu_id, 'كلية الطب البيطري', 'College of Veterinary Medicine') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'التشريح', 'Anatomy'),
        (college_id, 'العلوم الإكلينيكية', 'Clinical Sciences'),
        (college_id, 'الصحة العامة', 'Public Health'),
        (college_id, 'العلوم الطبية الحيوية', 'Biomedical Sciences'),
        (college_id, 'علم الأمراض', 'Pathology'),
        (college_id, 'الأحياء الدقيقة', 'Microbiology');
    END IF;
    
    -- كلية الصيدلة الإكلينيكية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kfu_id AND name = 'كلية الصيدلة الإكلينيكية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kfu_id, 'كلية الصيدلة الإكلينيكية', 'College of Clinical Pharmacy') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'الصيدلة الإكلينيكية', 'Clinical Pharmacy');
    END IF;
    
    -- الكلية التطبيقية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kfu_id AND name = 'الكلية التطبيقية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kfu_id, 'الكلية التطبيقية', 'Applied College') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'المحاسبة', 'Accounting'),
        (college_id, 'التسويق', 'Marketing'),
        (college_id, 'الحاسب الآلي ونظم المعلومات', 'Computer and Information Systems'),
        (college_id, 'التمريض العام', 'General Nursing'),
        (college_id, 'فني صحة الفم والأسنان', 'Oral Health Technician'),
        (college_id, 'العلوم المالية', 'Financial Sciences'),
        (college_id, 'إدارة المخاطر', 'Risk Management');
    END IF;
    
    -- كلية الدراسات التطبيقية وخدمة المجتمع
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kfu_id AND name = 'كلية الدراسات التطبيقية وخدمة المجتمع') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kfu_id, 'كلية الدراسات التطبيقية وخدمة المجتمع', 'College of Applied Studies and Community Service') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'الدراسات التطبيقية', 'Applied Studies');
    END IF;
    
    -- كلية المجتمع
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kfu_id AND name = 'كلية المجتمع') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kfu_id, 'كلية المجتمع', 'Community College') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'برامج المجتمع', 'Community Programs');
    END IF;
  END IF;
END $$;

-- جامعة الملك خالد - الكليات والتخصصات
DO $$
DECLARE
  kkau_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO kkau_id FROM universities WHERE name = 'جامعة الملك خالد' LIMIT 1;
  
  IF kkau_id IS NOT NULL THEN
    -- كلية العلوم الإنسانية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kkau_id AND name = 'كلية العلوم الإنسانية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kkau_id, 'كلية العلوم الإنسانية', 'College of Humanities') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'اللغة العربية وآدابها', 'Arabic Language and Literature'),
        (college_id, 'التاريخ', 'History'),
        (college_id, 'الجغرافيا', 'Geography'),
        (college_id, 'الإعلام والاتصال', 'Media and Communication');
    END IF;
    
    -- كلية الأعمال
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kkau_id AND name = 'كلية الأعمال') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kkau_id, 'كلية الأعمال', 'College of Business') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'إدارة الأعمال', 'Business Administration'),
        (college_id, 'إدارة مالية', 'Financial Management'),
        (college_id, 'موارد بشرية', 'Human Resources'),
        (college_id, 'محاسبة', 'Accounting'),
        (college_id, 'التسويق', 'Marketing'),
        (college_id, 'القانون', 'Law'),
        (college_id, 'نظم المعلومات الإدارية', 'Management Information Systems');
    END IF;
    
    -- كلية اللغات والترجمة
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = kkau_id AND name = 'كلية اللغات والترجمة') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (kkau_id, 'كلية اللغات والترجمة', 'College of Languages and Translation') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'اللغة الإنجليزية', 'English Language');
    END IF;
  END IF;
END $$;