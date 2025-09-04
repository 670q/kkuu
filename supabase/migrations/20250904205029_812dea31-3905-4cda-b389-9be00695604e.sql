-- Create services table for admin managed services
CREATE TABLE public.services (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  contact_number TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create summaries table for file uploads
CREATE TABLE public.summaries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  college_id UUID NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  uploaded_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.summaries ENABLE ROW LEVEL SECURITY;

-- Create policies for services
CREATE POLICY "Services are viewable by everyone" 
ON public.services 
FOR SELECT 
USING (true);

CREATE POLICY "Only admins can manage services" 
ON public.services 
FOR ALL 
USING (is_current_user_admin());

-- Create policies for summaries
CREATE POLICY "Summaries are viewable by everyone" 
ON public.summaries 
FOR SELECT 
USING (true);

CREATE POLICY "Only admins can manage summaries" 
ON public.summaries 
FOR ALL 
USING (is_current_user_admin());

-- Add triggers for updated_at
CREATE TRIGGER update_services_updated_at
BEFORE UPDATE ON public.services
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_summaries_updated_at
BEFORE UPDATE ON public.summaries
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for summaries if not exists
INSERT INTO storage.buckets (id, name, public) 
VALUES ('summaries', 'summaries', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies for summaries bucket
CREATE POLICY "Summaries are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'summaries');

CREATE POLICY "Only admins can upload summaries" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'summaries' AND is_current_user_admin());

CREATE POLICY "Only admins can update summaries" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'summaries' AND is_current_user_admin());

CREATE POLICY "Only admins can delete summaries" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'summaries' AND is_current_user_admin());