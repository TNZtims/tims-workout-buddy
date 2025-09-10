-- Add rest_time column to exercises table
ALTER TABLE exercises ADD COLUMN rest_time INTEGER DEFAULT 60;

-- Update existing exercises to have default 60 second rest time
UPDATE exercises SET rest_time = 60 WHERE rest_time IS NULL;
