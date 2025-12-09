-- Reset Database Script
-- Run this in Supabase SQL Editor to clear all data and start fresh

-- Delete all data from tables
TRUNCATE TABLE wardrobe_items CASCADE;
TRUNCATE TABLE profiles CASCADE;

-- Note: This will NOT delete users from auth.users
-- To delete auth users, go to Authentication > Users in Supabase dashboard
-- and manually delete them, OR run this:

-- Delete all auth users (CAREFUL - this deletes ALL users!)
-- Uncomment the line below if you want to delete all users:
-- DELETE FROM auth.users;

-- Verify tables are empty
SELECT COUNT(*) as wardrobe_items_count FROM wardrobe_items;
SELECT COUNT(*) as profiles_count FROM profiles;
