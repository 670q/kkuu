-- حذف الجامعات الفارغة من قاعدة البيانات
DELETE FROM universities WHERE name IS NULL OR name = '' OR TRIM(name) = '';