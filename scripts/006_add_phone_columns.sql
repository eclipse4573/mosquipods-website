-- Add phone number columns to reports and requests tables
ALTER TABLE reports ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS phone text;

-- Add comments
COMMENT ON COLUMN reports.phone IS 'Contact phone number with country code (WhatsApp/SMS enabled)';
COMMENT ON COLUMN requests.phone IS 'Contact phone number with country code (WhatsApp/SMS enabled)';
