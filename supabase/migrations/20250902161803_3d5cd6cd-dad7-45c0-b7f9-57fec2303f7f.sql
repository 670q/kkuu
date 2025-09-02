-- Create universities table
CREATE TABLE public.universities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT,
  city TEXT NOT NULL,
  region TEXT,
  website TEXT,
  logo_url TEXT,
  students_count INTEGER DEFAULT 0,
  professors_count INTEGER DEFAULT 0,
  ranking INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create colleges table
CREATE TABLE public.colleges (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  university_id UUID NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  name_en TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create departments table  
CREATE TABLE public.departments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  college_id UUID NOT NULL REFERENCES colleges(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  name_en TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create professors table
CREATE TABLE public.professors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT,
  title TEXT DEFAULT 'دكتور',
  email TEXT,
  department_id UUID NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  subjects TEXT[] DEFAULT '{}',
  bio TEXT,
  office TEXT,
  office_hours TEXT,
  image_url TEXT,
  rating_avg DECIMAL(2,1) DEFAULT 0.0,
  rating_count INTEGER DEFAULT 0,
  difficulty_level TEXT DEFAULT 'متوسط',
  would_take_again_percentage INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create ratings table
CREATE TABLE public.ratings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  professor_id UUID NOT NULL REFERENCES professors(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  difficulty INTEGER CHECK (difficulty >= 1 AND difficulty <= 5),
  would_take_again BOOLEAN,
  subject TEXT,
  comment TEXT,
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, professor_id)
);

-- Create profiles table for user information
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  university_id UUID REFERENCES universities(id),
  is_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.universities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies for universities (public read, admin write)
CREATE POLICY "Universities are viewable by everyone" 
ON public.universities FOR SELECT USING (true);

CREATE POLICY "Only admins can manage universities" 
ON public.universities FOR ALL 
USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true));

-- RLS Policies for colleges (public read, admin write)
CREATE POLICY "Colleges are viewable by everyone" 
ON public.colleges FOR SELECT USING (true);

CREATE POLICY "Only admins can manage colleges" 
ON public.colleges FOR ALL 
USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true));

-- RLS Policies for departments (public read, admin write)
CREATE POLICY "Departments are viewable by everyone" 
ON public.departments FOR SELECT USING (true);

CREATE POLICY "Only admins can manage departments" 
ON public.departments FOR ALL 
USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true));

-- RLS Policies for professors (public read, admin write)
CREATE POLICY "Professors are viewable by everyone" 
ON public.professors FOR SELECT USING (true);

CREATE POLICY "Only admins can manage professors" 
ON public.professors FOR ALL 
USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true));

-- RLS Policies for ratings (authenticated users can create, admins can manage)
CREATE POLICY "Approved ratings are viewable by everyone" 
ON public.ratings FOR SELECT USING (is_approved = true);

CREATE POLICY "Users can create their own ratings" 
ON public.ratings FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own ratings" 
ON public.ratings FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all ratings" 
ON public.ratings FOR ALL 
USING (EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true));

-- RLS Policies for profiles
CREATE POLICY "Profiles are viewable by owner and admins" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id OR EXISTS (SELECT 1 FROM profiles WHERE profiles.id = auth.uid() AND profiles.is_admin = true));

CREATE POLICY "Users can update their own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, is_admin)
  VALUES (
    NEW.id, 
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    CASE WHEN NEW.email = 'anasm5666@gmail.com' THEN true ELSE false END
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update professor rating statistics
CREATE OR REPLACE FUNCTION update_professor_stats()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE professors 
  SET 
    rating_avg = (
      SELECT COALESCE(ROUND(AVG(rating::numeric), 1), 0) 
      FROM ratings 
      WHERE professor_id = COALESCE(NEW.professor_id, OLD.professor_id) 
      AND is_approved = true
    ),
    rating_count = (
      SELECT COUNT(*) 
      FROM ratings 
      WHERE professor_id = COALESCE(NEW.professor_id, OLD.professor_id) 
      AND is_approved = true
    ),
    would_take_again_percentage = (
      SELECT COALESCE(ROUND(
        (COUNT(*) FILTER (WHERE would_take_again = true) * 100.0) / NULLIF(COUNT(*), 0)
      ), 0)
      FROM ratings 
      WHERE professor_id = COALESCE(NEW.professor_id, OLD.professor_id) 
      AND is_approved = true 
      AND would_take_again IS NOT NULL
    )
  WHERE id = COALESCE(NEW.professor_id, OLD.professor_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Trigger to update professor stats when ratings change
CREATE TRIGGER update_professor_stats_trigger
  AFTER INSERT OR UPDATE OR DELETE ON ratings
  FOR EACH ROW EXECUTE FUNCTION update_professor_stats();

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_universities_updated_at
    BEFORE UPDATE ON public.universities
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_colleges_updated_at
    BEFORE UPDATE ON public.colleges
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_departments_updated_at
    BEFORE UPDATE ON public.departments
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_professors_updated_at
    BEFORE UPDATE ON public.professors
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_ratings_updated_at
    BEFORE UPDATE ON public.ratings
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some sample data
INSERT INTO universities (name, city, students_count, professors_count, ranking) VALUES
('جامعة الملك سعود', 'الرياض', 65000, 1200, 1),
('جامعة الملك عبدالعزيز', 'جدة', 82000, 1500, 2),
('جامعة الملك فهد للبترول والمعادن', 'الظهران', 15000, 800, 3),
('جامعة الملك عبدالله للعلوم والتقنية', 'ثول', 3000, 400, 4),
('الجامعة الإسلامية', 'المدينة المنورة', 25000, 600, 5),
('جامعة أم القرى', 'مكة المكرمة', 45000, 900, 6);