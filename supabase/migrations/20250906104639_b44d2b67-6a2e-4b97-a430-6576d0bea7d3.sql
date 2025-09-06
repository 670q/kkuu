-- إضافة جدول طلبات رفع الملخصات
CREATE TABLE public.summary_requests (
    id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    title text NOT NULL,
    description text,
    subject text NOT NULL,
    file_url text,
    file_name text,
    link_url text,
    university_id uuid NOT NULL,
    college_id uuid NOT NULL,
    department_id uuid NOT NULL,
    uploaded_by uuid NOT NULL,
    status text NOT NULL DEFAULT 'pending',
    admin_notes text,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now()
);

-- تفعيل RLS
ALTER TABLE public.summary_requests ENABLE ROW LEVEL SECURITY;

-- سياسات RLS
CREATE POLICY "Users can view their own requests" 
ON public.summary_requests 
FOR SELECT 
USING (auth.uid() = uploaded_by);

CREATE POLICY "Users can create their own requests" 
ON public.summary_requests 
FOR INSERT 
WITH CHECK (auth.uid() = uploaded_by);

CREATE POLICY "Users can update their own requests" 
ON public.summary_requests 
FOR UPDATE 
USING (auth.uid() = uploaded_by);

CREATE POLICY "Admins can manage all requests" 
ON public.summary_requests 
FOR ALL 
USING (is_current_user_admin());

-- إضافة عمود الموافقة للملخصات
ALTER TABLE public.summaries ADD COLUMN IF NOT EXISTS is_approved boolean NOT NULL DEFAULT false;
ALTER TABLE public.summaries ADD COLUMN IF NOT EXISTS subject text;

-- إضافة trigger للـ updated_at
CREATE TRIGGER update_summary_requests_updated_at
    BEFORE UPDATE ON public.summary_requests
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();