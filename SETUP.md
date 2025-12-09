# Digital Wardrobe - Setup Guide

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- Git installed

## Step 1: Clone and Install

```bash
git clone <your-repo-url>
cd digital-wardrobe
npm install
```

## Step 2: Supabase Setup

### 2.1 Create a Supabase Project

1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
2. Click "New Project"
3. Fill in your project details
4. Wait for the database to be provisioned (takes ~2 minutes)

### 2.2 Run Database Migration

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New query"
3. Copy the entire contents from `supabase/migration-fix-policies.sql`
4. Paste and click **Run** (or press Ctrl/Cmd + Enter)
5. You should see "Success. No rows returned"

This creates:
- `profiles` table for user data
- `wardrobe_items` table for clothing items
- Row Level Security (RLS) policies
- Automatic triggers for profile creation

### 2.3 Get Your API Keys

1. In Supabase Dashboard, go to **Settings** > **API**
2. You'll see three important values:
   - **Project URL** (starts with https://)
   - **anon public** key
   - **service_role** key (⚠️ Keep this secret!)

## Step 3: Environment Variables

### 3.1 Create .env.local file

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

### 3.2 Fill in Your Values

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

⚠️ **IMPORTANT**:
- Never commit `.env.local` to git (it's in `.gitignore`)
- The `service_role` key has full database access - keep it secret!

## Step 4: Create First Admin User

### Option A: Via Supabase Dashboard (Recommended)

1. Go to **Authentication** > **Users** in Supabase Dashboard
2. Click "Add user" > "Create new user"
3. Enter email: `admin@wardrobe.ai` (or your preferred admin email)
4. Set a password
5. Click "Create user"
6. The profile will be created automatically with admin privileges

### Option B: Via Signup Page

1. Start the development server: `npm run dev`
2. Go to [http://localhost:3000/login](http://localhost:3000/login)
3. Click "Sign Up"
4. Enter your details
5. After signup, manually update the database to make yourself admin:
   ```sql
   -- Run this in Supabase SQL Editor
   UPDATE profiles
   SET is_admin = true
   WHERE email = 'your-email@example.com';
   ```

## Step 5: Run the Application

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Step 6: Deploy to Vercel (Optional)

### 6.1 Connect to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Import Project"
3. Connect your Git repository
4. Vercel will auto-detect Next.js

### 6.2 Add Environment Variables

In Vercel project settings, add these environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 6.3 Deploy

Click "Deploy" and wait for the build to complete!

## Troubleshooting

### Issue: "Failed to load resource: 500"

**Solution**: Make sure you ran the database migration (`supabase/migration-fix-policies.sql`)

### Issue: "Admin page shows no users"

**Solution**: Check that `SUPABASE_SERVICE_ROLE_KEY` is set in your environment variables

### Issue: "Cannot create user - infinite recursion"

**Solution**: Run `supabase/fix-recursion.sql` to remove the problematic admin policy

### Issue: "Build fails with Turbopack error"

**Solution**: This should be fixed in `next.config.ts`. Make sure you have the latest version.

## Need Help?

- Check the browser console for error messages
- Check Supabase logs: Dashboard > Logs > API
- Review the USER_GUIDE.md for usage instructions

## Security Checklist

Before going to production:

- [ ] `.env.local` is in `.gitignore`
- [ ] Never commit service role key to git
- [ ] Enable email confirmation in Supabase (Settings > Authentication)
- [ ] Set up proper CORS rules in Supabase
- [ ] Review and test all RLS policies
- [ ] Set up database backups in Supabase
- [ ] Use strong passwords for admin accounts
- [ ] Enable 2FA for your Supabase account

## Next Steps

1. Read [USER_GUIDE.md](./USER_GUIDE.md) to learn how to use the app
2. Customize the app to your needs
3. Add more features!

Happy organizing! 👔👗
