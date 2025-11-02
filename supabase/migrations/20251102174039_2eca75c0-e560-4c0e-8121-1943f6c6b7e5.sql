-- إضافة المزيد من الكليات العامة
INSERT INTO public.general_colleges (name, name_en) VALUES
('كلية علوم الحاسب والمعلومات', 'College of Computer Science and Information'),
('كلية العلوم', 'College of Science'),
('كلية الآداب', 'College of Arts'),
('كلية التربية', 'College of Education'),
('كلية الشريعة والدراسات الإسلامية', 'College of Sharia and Islamic Studies'),
('كلية اللغات والترجمة', 'College of Languages and Translation'),
('كلية الحقوق', 'College of Law'),
('كلية إدارة الأعمال', 'College of Business Administration'),
('كلية الاقتصاد والعلوم الإدارية', 'College of Economics and Administrative Sciences'),
('كلية السياحة والآثار', 'College of Tourism and Archaeology'),
('كلية علوم الرياضة والنشاط البدني', 'College of Sport Sciences and Physical Activity'),
('كلية الإعلام والاتصال', 'College of Media and Communication'),
('كلية الموسيقى', 'College of Music'),
('كلية التصاميم والفنون', 'College of Design and Arts'),
('كلية علوم الأغذية والزراعة', 'College of Food and Agriculture Sciences'),
('كلية علوم البحار', 'College of Marine Sciences'),
('كلية الأرصاد والبيئة وزراعة المناطق الجافة', 'College of Meteorology, Environment and Arid Land Agriculture'),
('كلية المجتمع', 'Community College'),
('الكلية التطبيقية', 'Applied College'),
('كلية الدراسات التطبيقية وخدمة المجتمع', 'College of Applied Studies and Community Service')
ON CONFLICT (name) DO NOTHING;

-- إضافة تخصصات كلية الطب
DO $$
DECLARE
  medicine_college_id UUID;
BEGIN
  SELECT id INTO medicine_college_id FROM public.general_colleges WHERE name = 'كلية الطب' LIMIT 1;
  
  IF medicine_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (medicine_college_id, 'الطب والجراحة', 'Medicine and Surgery'),
    (medicine_college_id, 'الطب الباطني', 'Internal Medicine'),
    (medicine_college_id, 'الجراحة العامة', 'General Surgery'),
    (medicine_college_id, 'طب الأطفال', 'Pediatrics'),
    (medicine_college_id, 'النساء والولادة', 'Obstetrics and Gynecology'),
    (medicine_college_id, 'طب العيون', 'Ophthalmology'),
    (medicine_college_id, 'الأنف والأذن والحنجرة', 'ENT'),
    (medicine_college_id, 'طب الأسرة والمجتمع', 'Family and Community Medicine'),
    (medicine_college_id, 'التشريح', 'Anatomy'),
    (medicine_college_id, 'علم الأمراض', 'Pathology'),
    (medicine_college_id, 'علم الأدوية والسموم', 'Pharmacology and Toxicology'),
    (medicine_college_id, 'الأحياء الدقيقة', 'Microbiology'),
    (medicine_college_id, 'الكيمياء الحيوية الطبية', 'Medical Biochemistry'),
    (medicine_college_id, 'الطب الشرعي والسموم', 'Forensic Medicine and Toxicology'),
    (medicine_college_id, 'جراحة العظام', 'Orthopedic Surgery'),
    (medicine_college_id, 'المسالك البولية', 'Urology'),
    (medicine_college_id, 'جراحة القلب والأوعية الدموية', 'Cardiovascular Surgery'),
    (medicine_college_id, 'جراحة الأعصاب', 'Neurosurgery'),
    (medicine_college_id, 'جراحة التجميل والترميم', 'Plastic and Reconstructive Surgery'),
    (medicine_college_id, 'طب الطوارئ', 'Emergency Medicine'),
    (medicine_college_id, 'طب التخدير والعناية المركزة', 'Anesthesiology and Critical Care'),
    (medicine_college_id, 'الأشعة التشخيصية', 'Diagnostic Radiology'),
    (medicine_college_id, 'الطب النفسي', 'Psychiatry'),
    (medicine_college_id, 'الطب البشري', 'Human Medicine'),
    (medicine_college_id, 'علم الأورام', 'Oncology')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;