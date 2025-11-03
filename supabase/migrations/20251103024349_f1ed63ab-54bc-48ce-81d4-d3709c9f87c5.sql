-- إضافة تخصصات كلية التمريض
DO $$
DECLARE
  nursing_college_id UUID;
BEGIN
  SELECT id INTO nursing_college_id FROM public.general_colleges WHERE name = 'كلية التمريض' LIMIT 1;
  
  IF nursing_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (nursing_college_id, 'التمريض العام', 'General Nursing'),
    (nursing_college_id, 'تمريض الباطني والجراحي', 'Medical-Surgical Nursing'),
    (nursing_college_id, 'تمريض الأطفال', 'Pediatric Nursing'),
    (nursing_college_id, 'تمريض النساء والولادة', 'Maternity Nursing'),
    (nursing_college_id, 'تمريض الصحة النفسية', 'Psychiatric Nursing'),
    (nursing_college_id, 'تمريض المجتمع', 'Community Nursing'),
    (nursing_college_id, 'تمريض العناية المركزة', 'Critical Care Nursing'),
    (nursing_college_id, 'تمريض الطوارئ', 'Emergency Nursing'),
    (nursing_college_id, 'تمريض العمليات', 'Operating Room Nursing'),
    (nursing_college_id, 'التمريض الإداري', 'Nursing Administration'),
    (nursing_college_id, 'تمريض كبار السن', 'Gerontological Nursing'),
    (nursing_college_id, 'تمريض الأورام', 'Oncology Nursing'),
    (nursing_college_id, 'ممارسات التمريض', 'Nursing Practices'),
    (nursing_college_id, 'علوم التمريض', 'Nursing Sciences'),
    (nursing_college_id, 'تمريض الرعاية الأولية', 'Primary Care Nursing')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;

-- إضافة تخصصات كلية العلوم الطبية التطبيقية
DO $$
DECLARE
  ams_college_id UUID;
BEGIN
  SELECT id INTO ams_college_id FROM public.general_colleges WHERE name = 'كلية العلوم الطبية التطبيقية' LIMIT 1;
  
  IF ams_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (ams_college_id, 'علوم المختبرات الإكلينيكية', 'Clinical Laboratory Sciences'),
    (ams_college_id, 'الأشعة التشخيصية', 'Diagnostic Radiology'),
    (ams_college_id, 'العلاج الطبيعي', 'Physical Therapy'),
    (ams_college_id, 'العلاج التنفسي', 'Respiratory Therapy'),
    (ams_college_id, 'رعاية الأسنان', 'Dental Hygiene'),
    (ams_college_id, 'تقنيات القلب', 'Cardiovascular Technology'),
    (ams_college_id, 'علوم صحة المجتمع', 'Community Health Sciences'),
    (ams_college_id, 'التعليم الصحي', 'Health Education'),
    (ams_college_id, 'البصريات وعلوم الرؤية', 'Optometry and Vision Sciences'),
    (ams_college_id, 'السمعيات وعلوم السمع', 'Audiology and Hearing Sciences'),
    (ams_college_id, 'علاج النطق والتخاطب', 'Speech and Language Therapy'),
    (ams_college_id, 'العلاج الوظيفي', 'Occupational Therapy'),
    (ams_college_id, 'تقنية التخدير', 'Anesthesia Technology'),
    (ams_college_id, 'تقنية علم الأعصاب', 'Neuroscience Technology'),
    (ams_college_id, 'تقنية الغسيل الكلوي', 'Dialysis Technology'),
    (ams_college_id, 'الأطراف الاصطناعية والأجهزة المساعدة', 'Prosthetics and Orthotics'),
    (ams_college_id, 'تقنيات المختبرات الطبية', 'Medical Laboratory Technology'),
    (ams_college_id, 'المعلوماتية الصحية', 'Health Informatics'),
    (ams_college_id, 'علوم التأهيل الطبي', 'Medical Rehabilitation Sciences')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;