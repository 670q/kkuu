-- إضافة الجامعات السعودية من الدليل

-- الجامعات الحكومية
INSERT INTO universities (name, name_en, city, region, students_count, professors_count) VALUES
('جامعة الملك سعود', 'King Saud University', 'الرياض', 'الرياض', 0, 0),
('جامعة الملك عبد العزيز', 'King Abdulaziz University', 'جدة', 'مكة المكرمة', 0, 0),
('جامعة الملك فهد للبترول والمعادن', 'King Fahd University of Petroleum and Minerals', 'الظهران', 'الشرقية', 0, 0),
('جامعة أم القرى', 'Umm Al-Qura University', 'مكة المكرمة', 'مكة المكرمة', 0, 0),
('جامعة الإمام محمد بن سعود الإسلامية', 'Imam Mohammad Ibn Saud Islamic University', 'الرياض', 'الرياض', 0, 0),
('جامعة الأميرة نورة بنت عبد الرحمن', 'Princess Nourah bint Abdulrahman University', 'الرياض', 'الرياض', 0, 0),
('جامعة الملك خالد', 'King Khalid University', 'أبها', 'عسير', 0, 0),
('جامعة القصيم', 'Qassim University', 'بريدة', 'القصيم', 0, 0),
('جامعة طيبة', 'Taibah University', 'المدينة المنورة', 'المدينة المنورة', 0, 0),
('جامعة جازان', 'Jazan University', 'جازان', 'جازان', 0, 0)
ON CONFLICT DO NOTHING;

-- الجامعات الأهلية
INSERT INTO universities (name, name_en, city, region, students_count, professors_count) VALUES
('جامعة الأمير سلطان', 'Prince Sultan University', 'الرياض', 'الرياض', 0, 0),
('جامعة الفيصل', 'Alfaisal University', 'الرياض', 'الرياض', 0, 0),
('جامعة دار الحكمة', 'Dar Al-Hekma University', 'جدة', 'مكة المكرمة', 0, 0),
('جامعة اليمامة', 'Al Yamamah University', 'الرياض', 'الرياض', 0, 0),
('جامعة الأمير محمد بن فهد', 'Prince Mohammad Bin Fahd University', 'الخبر', 'الشرقية', 0, 0),
('جامعة الأعمال والتكنولوجيا', 'University of Business and Technology', 'جدة', 'مكة المكرمة', 0, 0)
ON CONFLICT DO NOTHING;

-- إضافة الكليات لجامعة الملك سعود
INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الطب', 'College of Medicine', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الأسنان', 'College of Dentistry', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الصيدلة', 'College of Pharmacy', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم الطبية التطبيقية', 'College of Applied Medical Sciences', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية التمريض', 'College of Nursing', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الخدمات الطبية الطارئة', 'College of Emergency Medical Services', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الهندسة', 'College of Engineering', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية علوم الحاسب والمعلومات', 'College of Computer and Information Sciences', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العمارة والتخطيط', 'College of Architecture and Planning', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية علوم الأغذية والزراعة', 'College of Food and Agriculture Sciences', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية إدارة الأعمال', 'College of Business Administration', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الحقوق', 'College of Law', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية اللغات والترجمة', 'College of Languages and Translation', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الآداب', 'College of Arts', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية التربية', 'College of Education', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية السياحة والآثار', 'College of Tourism and Archaeology', id FROM universities WHERE name = 'جامعة الملك سعود'
ON CONFLICT DO NOTHING;

-- إضافة الكليات لجامعة الملك عبد العزيز
INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الطب', 'College of Medicine', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الأسنان', 'College of Dentistry', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الصيدلة', 'College of Pharmacy', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم الطبية التطبيقية', 'College of Applied Medical Sciences', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الهندسة', 'College of Engineering', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية علوم الحاسب وتقنية المعلومات', 'College of Computing and Information Technology', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم', 'College of Science', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية علوم الأرض', 'College of Earth Sciences', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية البيئة وزراعة المناطق الجافة', 'College of Meteorology and Environment', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية علوم البحار', 'College of Marine Sciences', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الآداب', 'College of Arts', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الحقوق', 'College of Law', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الإعلام', 'College of Communication and Media', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الاقتصاد والإدارة', 'Faculty of Economics and Administration', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم الإنسانية', 'College of Humanities', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'معهد السياحة', 'Institute of Tourism', id FROM universities WHERE name = 'جامعة الملك عبد العزيز'
ON CONFLICT DO NOTHING;

-- إضافة الكليات لجامعة الملك فهد للبترول والمعادن
INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الهندسة', 'College of Engineering', id FROM universities WHERE name = 'جامعة الملك فهد للبترول والمعادن'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الحاسبات والرياضيات', 'College of Computing and Mathematics', id FROM universities WHERE name = 'جامعة الملك فهد للبترول والمعادن'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم', 'College of Science', id FROM universities WHERE name = 'جامعة الملك فهد للبترول والمعادن'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الإدارة الصناعية', 'College of Industrial Management', id FROM universities WHERE name = 'جامعة الملك فهد للبترول والمعادن'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العمارة والتخطيط', 'College of Architecture and Planning', id FROM universities WHERE name = 'جامعة الملك فهد للبترول والمعادن'
ON CONFLICT DO NOTHING;

-- إضافة الكليات لجامعة أم القرى
INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الطب', 'College of Medicine', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الصيدلة', 'College of Pharmacy', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الأسنان', 'College of Dentistry', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية التمريض', 'College of Nursing', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم الصحية', 'College of Health Sciences', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية المعلوماتية الصحية', 'College of Health Informatics', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الهندسة', 'College of Engineering', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية علوم الحاسب الآلي', 'College of Computer Science', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العمارة والتصميم', 'College of Architecture and Design', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم التطبيقية', 'College of Applied Sciences', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الشريعة', 'College of Sharia', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية أصول الدين', 'College of Islamic Studies', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الدراسات القضائية', 'College of Judicial Studies', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية إدارة الأعمال', 'College of Business Administration', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية التربية', 'College of Education', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية العلوم الاجتماعية', 'College of Social Sciences', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية اللغة العربية وآدابها', 'College of Arabic Language', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;

INSERT INTO colleges (name, name_en, university_id) 
SELECT 'كلية الفنون والتصاميم', 'College of Art and Design', id FROM universities WHERE name = 'جامعة أم القرى'
ON CONFLICT DO NOTHING;