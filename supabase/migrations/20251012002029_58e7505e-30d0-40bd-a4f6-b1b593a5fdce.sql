-- جامعة طيبة - الكليات والتخصصات
DO $$
DECLARE
  taibah_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO taibah_id FROM universities WHERE name = 'جامعة طيبة' LIMIT 1;
  
  IF taibah_id IS NOT NULL THEN
    -- كلية التمريض
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = taibah_id AND name = 'كلية التمريض') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (taibah_id, 'كلية التمريض', 'College of Nursing') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'التمريض', 'Nursing'),
        (college_id, 'تمريض الأمومة والطفولة', 'Maternity and Child Nursing'),
        (college_id, 'تمريض باطنة وجراحة', 'Medical-Surgical Nursing'),
        (college_id, 'تمريض صحة المجتمع', 'Community Health Nursing');
    END IF;
    
    -- كلية علوم التأهيل الطبي
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = taibah_id AND name = 'كلية علوم التأهيل الطبي') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (taibah_id, 'كلية علوم التأهيل الطبي', 'College of Medical Rehabilitation Sciences') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'علوم التأهيل الطبي', 'Medical Rehabilitation Sciences');
    END IF;
    
    -- كلية التصاميم والفنون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = taibah_id AND name = 'كلية التصاميم والفنون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (taibah_id, 'كلية التصاميم والفنون', 'College of Designs and Arts') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'تصميم الأزياء', 'Fashion Design'),
        (college_id, 'التصميم الجرافيكي', 'Graphic Design');
    END IF;
  END IF;
END $$;

-- جامعة القصيم - الكليات والتخصصات
DO $$
DECLARE
  qassim_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO qassim_id FROM universities WHERE name = 'جامعة القصيم' LIMIT 1;
  
  IF qassim_id IS NOT NULL THEN
    -- كلية الطب البشري
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = qassim_id AND name = 'كلية الطب البشري') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (qassim_id, 'كلية الطب البشري', 'College of Medicine') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'الطب البشري', 'Medicine');
    END IF;
    
    -- كلية العمارة والتخطيط
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = qassim_id AND name = 'كلية العمارة والتخطيط') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (qassim_id, 'كلية العمارة والتخطيط', 'College of Architecture and Planning') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES (college_id, 'العمارة والتخطيط', 'Architecture and Planning');
    END IF;
    
    -- كلية الزراعة والطب البيطري
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = qassim_id AND name = 'كلية الزراعة والطب البيطري') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (qassim_id, 'كلية الزراعة والطب البيطري', 'College of Agriculture and Veterinary Medicine') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الزراعة', 'Agriculture'),
        (college_id, 'الطب البيطري', 'Veterinary Medicine');
    END IF;
    
    -- كلية اللغة العربية والدراسات الاجتماعية
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = qassim_id AND name = 'كلية اللغة العربية والدراسات الاجتماعية') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (qassim_id, 'كلية اللغة العربية والدراسات الاجتماعية', 'College of Arabic Language and Social Studies') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'اللغة العربية', 'Arabic Language'),
        (college_id, 'التاريخ', 'History'),
        (college_id, 'الجغرافيا', 'Geography'),
        (college_id, 'علم الاجتماع', 'Sociology');
    END IF;
    
    -- كلية الفنون والتصاميم
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = qassim_id AND name = 'كلية الفنون والتصاميم') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (qassim_id, 'كلية الفنون والتصاميم', 'College of Arts and Designs') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الفنون البصرية', 'Visual Arts'),
        (college_id, 'التصميم الجرافيكي', 'Graphic Design');
    END IF;
  END IF;
END $$;

-- جامعة تبوك - الكليات والتخصصات
DO $$
DECLARE
  tabuk_id UUID;
  college_id UUID;
BEGIN
  SELECT id INTO tabuk_id FROM universities WHERE name = 'جامعة تبوك' LIMIT 1;
  
  IF tabuk_id IS NOT NULL THEN
    -- كلية التربية والآداب
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = tabuk_id AND name = 'كلية التربية والآداب') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (tabuk_id, 'كلية التربية والآداب', 'College of Education and Arts') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'اللغة العربية', 'Arabic Language'),
        (college_id, 'اللغات والترجمة', 'Languages and Translation'),
        (college_id, 'التربية وعلم النفس', 'Education and Psychology'),
        (college_id, 'الملابس والنسيج', 'Clothing and Textiles'),
        (college_id, 'الاقتصاد المنزلي', 'Home Economics');
    END IF;
    
    -- كلية التصاميم والفنون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = tabuk_id AND name = 'كلية التصاميم والفنون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (tabuk_id, 'كلية التصاميم والفنون', 'College of Designs and Arts') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'التصميم الداخلي', 'Interior Design'),
        (college_id, 'تصميم الأزياء والمنسوجات', 'Fashion and Textile Design'),
        (college_id, 'تصميم الجرافيك', 'Graphic Design'),
        (college_id, 'المونتاج الرقمي', 'Digital Montage');
    END IF;
    
    -- كلية الشريعة والقانون
    IF NOT EXISTS (SELECT 1 FROM colleges WHERE university_id = tabuk_id AND name = 'كلية الشريعة والقانون') THEN
      INSERT INTO colleges (university_id, name, name_en) VALUES (tabuk_id, 'كلية الشريعة والقانون', 'College of Sharia and Law') RETURNING id INTO college_id;
      INSERT INTO departments (college_id, name, name_en) VALUES
        (college_id, 'الشريعة', 'Sharia'),
        (college_id, 'الأنظمة', 'Laws'),
        (college_id, 'الدراسات الإسلامية', 'Islamic Studies');
    END IF;
  END IF;
END $$;