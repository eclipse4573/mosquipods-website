-- Add case_number column to reports table
ALTER TABLE public.reports
ADD COLUMN IF NOT EXISTS case_number TEXT UNIQUE;

-- Add case_number column to requests table
ALTER TABLE public.requests
ADD COLUMN IF NOT EXISTS case_number TEXT UNIQUE;

-- Create sequence starting at 40 for case numbers
CREATE SEQUENCE IF NOT EXISTS case_number_seq START 40;
