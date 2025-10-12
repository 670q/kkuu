-- إضافة الجامعات الناقصة
INSERT INTO universities (name, name_en, city, ranking) 
SELECT * FROM (VALUES
  ('جامعة الملك فيصل', 'King Faisal University', 'الأحساء', 3),
  ('جامعة الملك خالد', 'King Khalid University', 'أبها', 4),
  ('جامعة طيبة', 'Taibah University', 'المدينة المنورة', 6),
  ('جامعة القصيم', 'Qassim University', 'بريدة', 7),
  ('جامعة تبوك', 'Tabuk University', 'تبوك', 8),
  ('جامعة جازان', 'Jazan University', 'جازان', 9),
  ('جامعة حائل', 'University of Hail', 'حائل', 10),
  ('جامعة الباحة', 'Al Baha University', 'الباحة', 11),
  ('جامعة نجران', 'Najran University', 'نجران', 12),
  ('جامعة الحدود الشمالية', 'Northern Border University', 'عرعر', 13),
  ('جامعة الجوف', 'Al Jouf University', 'سكاكا', 14)
) AS v(name, name_en, city, ranking)
WHERE NOT EXISTS (
  SELECT 1 FROM universities WHERE universities.name = v.name
);