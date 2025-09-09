-- إضافة العلاقات الخارجية المفقودة لجدول summary_requests
ALTER TABLE public.summary_requests 
ADD CONSTRAINT fk_summary_requests_university 
FOREIGN KEY (university_id) REFERENCES public.universities (id);

ALTER TABLE public.summary_requests 
ADD CONSTRAINT fk_summary_requests_college 
FOREIGN KEY (college_id) REFERENCES public.colleges (id);

ALTER TABLE public.summary_requests 
ADD CONSTRAINT fk_summary_requests_department 
FOREIGN KEY (department_id) REFERENCES public.departments (id);