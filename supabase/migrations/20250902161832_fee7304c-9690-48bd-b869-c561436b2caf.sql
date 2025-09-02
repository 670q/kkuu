-- Fix security issues by setting proper search_path for functions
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
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Fix security issues for update professor stats function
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
$$ LANGUAGE plpgsql SET search_path = public;