-- Add missing columns to summaries table
ALTER TABLE public.summaries 
ADD COLUMN IF NOT EXISTS description text,
ADD COLUMN IF NOT EXISTS link_url text;

-- Make file_url and file_name nullable since we can have either files or links
ALTER TABLE public.summaries 
ALTER COLUMN file_url DROP NOT NULL,
ALTER COLUMN file_name DROP NOT NULL;