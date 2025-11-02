-- إضافة تخصصات كلية طب الأسنان
DO $$
DECLARE
  dentistry_college_id UUID;
BEGIN
  SELECT id INTO dentistry_college_id FROM public.general_colleges WHERE name = 'كلية طب الأسنان' LIMIT 1;
  
  IF dentistry_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (dentistry_college_id, 'طب الأسنان العام', 'General Dentistry'),
    (dentistry_college_id, 'جراحة الفم والوجه والفكين', 'Oral and Maxillofacial Surgery'),
    (dentistry_college_id, 'العلاج التحفظي', 'Conservative Dentistry'),
    (dentistry_college_id, 'التيجان والجسور', 'Prosthodontics'),
    (dentistry_college_id, 'أمراض اللثة ودواعم الأسنان', 'Periodontics'),
    (dentistry_college_id, 'طب أسنان الأطفال', 'Pediatric Dentistry'),
    (dentistry_college_id, 'تقويم الأسنان', 'Orthodontics'),
    (dentistry_college_id, 'الأشعة الفموية والوجهية الفكية', 'Oral and Maxillofacial Radiology'),
    (dentistry_college_id, 'علوم الفم الأساسية والسريرية', 'Basic and Clinical Oral Sciences'),
    (dentistry_college_id, 'علوم طب الأسنان الوقائي', 'Preventive Dental Sciences'),
    (dentistry_college_id, 'إعادة تأهيل الفم والوجه والفكين', 'Oral and Maxillofacial Rehabilitation'),
    (dentistry_college_id, 'وقاية الأسنان', 'Dental Prevention'),
    (dentistry_college_id, 'استبدال الأسنان الاصطناعي', 'Prosthodontics'),
    (dentistry_college_id, 'زراعة الأسنان', 'Dental Implantology'),
    (dentistry_college_id, 'طب الأسنان لذوي الاحتياجات الخاصة', 'Special Needs Dentistry')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;

-- إضافة تخصصات كلية الصيدلة
DO $$
DECLARE
  pharmacy_college_id UUID;
BEGIN
  SELECT id INTO pharmacy_college_id FROM public.general_colleges WHERE name = 'كلية الصيدلة' LIMIT 1;
  
  IF pharmacy_college_id IS NOT NULL THEN
    INSERT INTO public.general_departments (general_college_id, name, name_en) VALUES
    (pharmacy_college_id, 'الصيدلة الإكلينيكية', 'Clinical Pharmacy'),
    (pharmacy_college_id, 'الصيدلانيات', 'Pharmaceutics'),
    (pharmacy_college_id, 'الكيمياء الصيدلية', 'Pharmaceutical Chemistry'),
    (pharmacy_college_id, 'العقاقير والنباتات الطبية', 'Pharmacognosy'),
    (pharmacy_college_id, 'علم الأدوية والسموم', 'Pharmacology and Toxicology'),
    (pharmacy_college_id, 'الأحياء الدقيقة والمناعة', 'Microbiology and Immunology'),
    (pharmacy_college_id, 'الصيدلة السريرية', 'Clinical Pharmacy'),
    (pharmacy_college_id, 'النواتج الطبيعية', 'Natural Products'),
    (pharmacy_college_id, 'العلوم الصيدلانية', 'Pharmaceutical Sciences'),
    (pharmacy_college_id, 'الممارسات الصيدلانية', 'Pharmaceutical Practices'),
    (pharmacy_college_id, 'الممارسة الصيدلية', 'Pharmacy Practice'),
    (pharmacy_college_id, 'العلوم الصيدلية', 'Pharmaceutical Sciences'),
    (pharmacy_college_id, 'الأدوية والسموم', 'Drugs and Toxicology'),
    (pharmacy_college_id, 'صيدلة المجتمع', 'Community Pharmacy'),
    (pharmacy_college_id, 'الصيدلة الصناعية', 'Industrial Pharmacy')
    ON CONFLICT (general_college_id, name) DO NOTHING;
  END IF;
END $$;