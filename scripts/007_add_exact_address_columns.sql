-- Add exact_address column to reports table
ALTER TABLE reports ADD COLUMN IF NOT EXISTS exact_address TEXT;

-- Add exact_address column to requests table
ALTER TABLE requests ADD COLUMN IF NOT EXISTS exact_address TEXT;

-- Add comments to describe the columns
COMMENT ON COLUMN reports.exact_address IS 'Detailed address information provided by the user';
COMMENT ON COLUMN requests.exact_address IS 'Detailed address information provided by the user';
