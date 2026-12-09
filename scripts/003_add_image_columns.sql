-- Add image_url column to reports table
ALTER TABLE public.reports
ADD COLUMN IF NOT EXISTS image_url TEXT;

-- Add image_url column to requests table
ALTER TABLE public.requests
ADD COLUMN IF NOT EXISTS image_url TEXT;
