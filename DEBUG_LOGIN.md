# 🔍 Debugging Login Issues

## Step 1: Check Browser Console

1. Open http://localhost:3000/login in your browser
2. **Open Developer Tools** (F12 or Right-click → Inspect)
3. Go to the **Console** tab
4. Try to log in
5. Look for error messages - you should see:
   - "Attempting login with email: ..."
   - "Login error details: ..." (if it fails)

## Step 2: Verify Users Exist in Supabase

1. Go to your **Supabase Dashboard**
2. Click **Authentication** → **Users**
3. **Do you see any users listed?**
   - ✅ If YES: Note the email address
   - ❌ If NO: You need to create a user first!

## Step 3: Create a Test User

### Option A: Through Supabase Dashboard

1. **Authentication** → **Users** → **Add user**
2. Click **"Create new user"**
3. Fill in:
   - **Email**: `test@example.com`
   - **Password**: `test123456`
   - **Auto Confirm User**: ✅ **CHECK THIS BOX!**
4. Click **"Create user"**

### Option B: Through Sign-Up Form

1. Go to http://localhost:3000/login
2. Click **"Don't have an account? Sign Up"**
3. Fill in:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Password**: test123456
   - **Confirm Password**: test123456
4. Click **"Create Account"**
5. Check the browser console for any errors

## Step 4: Check Email Confirmation Settings

**This is likely the issue!** Supabase might require email confirmation.

1. Go to **Supabase Dashboard** → **Authentication** → **Providers**
2. Click on **Email** provider
3. Look for **"Confirm email"** setting
4. **Turn it OFF** for testing:
   - Set **"Confirm email"** to **Disabled**
   - Click **Save**

## Step 5: Test Login Again

1. Go to http://localhost:3000/login
2. Try logging in with:
   - **Email**: test@example.com
   - **Password**: test123456
3. Check the browser console for detailed error messages

## Common Issues & Solutions

### Issue 1: "Email not confirmed"
**Solution**: 
- Go to Supabase → Authentication → Providers → Email
- Disable "Confirm email" setting
- OR manually confirm users in Authentication → Users → Click user → Confirm email

### Issue 2: "Invalid login credentials"
**Solution**:
- Make sure you're using the EXACT email and password
- Passwords are case-sensitive
- Try creating a new user through Supabase dashboard with "Auto Confirm User" checked

### Issue 3: "User not found"
**Solution**:
- Check if user exists in Authentication → Users
- If not, create one through the dashboard or sign-up form

### Issue 4: Network/CORS errors
**Solution**:
- Check your `.env.local` has correct Supabase URL and key
- Restart your dev server: `npm run dev`

## Step 6: Manual Test via SQL

Run this in **Supabase SQL Editor** to check if users exist:

```sql
-- Check auth users
SELECT email, confirmed_at, created_at 
FROM auth.users 
ORDER BY created_at DESC;

-- Check profiles
SELECT email, name, is_admin, created_at 
FROM profiles 
ORDER BY created_at DESC;
```

## Step 7: Reset Password (If Needed)

If you forgot the password for a user:

1. **Supabase Dashboard** → **Authentication** → **Users**
2. Click on the user
3. Click **"Send password recovery email"**
4. OR set a new password directly in the dashboard

---

## Quick Fix: Create Admin User

Run this in **Supabase SQL Editor**:

```sql
-- First, create the auth user (replace with your email)
-- Note: You'll need to do this through the Supabase dashboard
-- Go to Authentication > Users > Add user

-- Then make them admin (after creating the user above)
UPDATE profiles 
SET is_admin = TRUE 
WHERE email = 'your-email@example.com';
```

---

## What to Check in Browser Console

When you try to login, you should see:

✅ **Success**:
```
Login form submitted with email: test@example.com
Attempting login with email: test@example.com
Login successful for user: test@example.com
```

❌ **Failure**:
```
Login form submitted with email: test@example.com
Attempting login with email: test@example.com
Login error details: { message: "...", status: ..., name: "..." }
```

**Send me the error message from the console and I can help you fix it!**
