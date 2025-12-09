-- Fix infinite recursion in admin policy
-- Run this in your Supabase SQL Editor

-- Drop the problematic admin policy that causes infinite recursion
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

-- SOLUTION: Instead of a policy that checks the profiles table (causing recursion),
-- we'll use a service role key in the backend for admin operations.
-- For now, we simply won't have a database-level admin policy.
-- Users can only view their own profile at the database level,
-- and admin functionality will be handled through service role API calls.

-- If you really need database-level admin access, you would need to:
-- 1. Use Supabase service role key (bypasses RLS) for admin queries
-- 2. Or create a separate admin_users table to track admin status
-- 3. Or use custom claims in JWT tokens

-- For this app, we'll handle admin checks in the application layer
-- and use the service role key for admin operations if needed.
