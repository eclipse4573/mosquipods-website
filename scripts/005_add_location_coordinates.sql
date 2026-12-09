-- Add latitude and longitude columns to reports and requests tables

-- Add columns to reports table
ALTER TABLE public.reports
ADD COLUMN IF NOT EXISTS latitude numeric,
ADD COLUMN IF NOT EXISTS longitude numeric;

-- Add columns to requests table
ALTER TABLE public.requests
ADD COLUMN IF NOT EXISTS latitude numeric,
ADD COLUMN IF NOT EXISTS longitude numeric;

-- Create indexes for better query performance on location-based searches
CREATE INDEX IF NOT EXISTS idx_reports_location ON public.reports(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_requests_location ON public.requests(latitude, longitude);

-- Add comments to document the columns
COMMENT ON COLUMN public.reports.latitude IS 'Latitude coordinate of the reported stagnant water location';
COMMENT ON COLUMN public.reports.longitude IS 'Longitude coordinate of the reported stagnant water location';
COMMENT ON COLUMN public.requests.latitude IS 'Latitude coordinate of the requested deployment location';
COMMENT ON COLUMN public.requests.longitude IS 'Longitude coordinate of the requested deployment location';
