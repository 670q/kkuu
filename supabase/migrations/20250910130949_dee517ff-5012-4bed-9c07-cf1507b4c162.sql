-- Create professor requests table for students to request new professors
CREATE TABLE public.professor_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT,
  title TEXT DEFAULT 'دكتور',
  email TEXT,
  office TEXT,
  office_hours TEXT,
  bio TEXT,
  subjects TEXT[] DEFAULT '{}',
  university_id UUID NOT NULL,
  college_id UUID NOT NULL,
  department_id UUID NOT NULL,
  difficulty_level TEXT DEFAULT 'متوسط',
  requested_by UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.professor_requests ENABLE ROW LEVEL SECURITY;

-- Create policies for professor requests
CREATE POLICY "Users can create professor requests" 
ON public.professor_requests 
FOR INSERT 
WITH CHECK (auth.uid() = requested_by);

CREATE POLICY "Users can view their own requests" 
ON public.professor_requests 
FOR SELECT 
USING (auth.uid() = requested_by);

CREATE POLICY "Users can update their own pending requests" 
ON public.professor_requests 
FOR UPDATE 
USING (auth.uid() = requested_by AND status = 'pending');

CREATE POLICY "Admins can manage all professor requests" 
ON public.professor_requests 
FOR ALL 
USING (is_current_user_admin());

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_professor_requests_updated_at
BEFORE UPDATE ON public.professor_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Add index for better performance
CREATE INDEX idx_professor_requests_status ON public.professor_requests(status);
CREATE INDEX idx_professor_requests_requested_by ON public.professor_requests(requested_by);