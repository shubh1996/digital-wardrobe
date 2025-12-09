# 🚀 Supabase Setup Guide

## Why Supabase?

✅ **100% Free** for your use case  
✅ **Better than Firebase** - Full SQL database with powerful queries  
✅ **Includes everything** - Auth, Database, Storage in one place  
✅ **No credit card required**  
✅ **More generous limits** - Perfect for personal projects

---

## Step 1: Create Supabase Project (5 minutes)

1. **Go to [Supabase](https://supabase.com/)**
   - Click "Start your project"
   - Sign up with GitHub (recommended) or email

2. **Create a new project:**
   - Click "New Project"
   - **Organization**: Create new or use existing
   - **Name**: `digital-wardrobe`
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to you
   - **Pricing Plan**: Free (no credit card needed!)
   - Click "Create new project"

3. **Wait 2-3 minutes** for your project to be ready ☕

---

## Step 2: Get Your API Credentials

1. In your Supabase dashboard, click **Settings** (gear icon) → **API**

2. **Copy these values:**
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (the long string under "Project API keys")

3. **Update your `.env.local` file:**

```bash
cd /Users/shubh/Desktop/Projects/digital-wardrobe
```

Open `.env.local` and paste:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## Step 3: Set Up Database Schema

1. **In Supabase Dashboard**, go to **SQL Editor** (left sidebar)

2. **Click "New query"**

3. **Copy the entire contents** of `supabase/schema.sql` from this project

4. **Paste into the SQL Editor** and click **Run** (or press Cmd/Ctrl + Enter)

5. **Verify tables were created:**
   - Go to **Table Editor** (left sidebar)
   - You should see: `profiles` and `wardrobe_items` tables

---

## Step 4: Set Up Storage Bucket

1. **Go to Storage** (left sidebar)

2. **Click "Create a new bucket"**
   - **Name**: `wardrobe-images`
   - **Public bucket**: ✅ **Yes** (check this box)
   - Click "Create bucket"

3. **Set up storage policies:**
   - Click on the `wardrobe-images` bucket
   - Go to **Policies** tab
   - Click "New Policy"
   
   **Policy 1: Allow authenticated users to upload**
   ```sql
   CREATE POLICY "Users can upload their own images"
   ON storage.objects FOR INSERT
   TO authenticated
   WITH CHECK (bucket_id = 'wardrobe-images' AND (storage.foldername(name))[1] = auth.uid()::text);
   ```
   
   **Policy 2: Allow public read access**
   ```sql
   CREATE POLICY "Public can view images"
   ON storage.objects FOR SELECT
   TO public
   USING (bucket_id = 'wardrobe-images');
   ```
   
   **Policy 3: Allow users to delete their own images**
   ```sql
   CREATE POLICY "Users can delete their own images"
   ON storage.objects FOR DELETE
   TO authenticated
   USING (bucket_id = 'wardrobe-images' AND (storage.foldername(name))[1] = auth.uid()::text);
   ```

---

## Step 5: Enable Email Authentication

1. **Go to Authentication** → **Providers** (left sidebar)

2. **Email provider should already be enabled** ✅

3. **Configure email settings** (optional):
   - Go to **Authentication** → **Email Templates**
   - Customize confirmation and password reset emails

---

## Step 6: Create Your Admin Account

1. **Go to Authentication** → **Users**

2. **Click "Add user" → "Create new user"**
   - **Email**: `admin@wardrobe.ai`
   - **Password**: Choose a secure password
   - **Auto Confirm User**: ✅ Yes
   - Click "Create user"

3. **Make this user an admin:**
   - Go to **SQL Editor**
   - Run this query:
   ```sql
   UPDATE profiles 
   SET is_admin = TRUE 
   WHERE email = 'admin@wardrobe.ai';
   ```

---

## Step 7: Test Your App! 🎉

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open http://localhost:3000**

3. **Try logging in** with your admin account

4. **Upload a clothing item** to test storage

---

## 🎯 What You Get (Free Tier)

| Feature | Free Tier Limit |
|---------|----------------|
| **Database** | 500 MB |
| **Storage** | 1 GB |
| **Bandwidth** | 2 GB/month |
| **Users** | Unlimited |
| **API Requests** | Unlimited |
| **Realtime** | Unlimited |

**This is MORE than enough for thousands of clothing items!**

---

## 🔍 Troubleshooting

### "Invalid API key" error
- Double-check your `.env.local` has the correct URL and anon key
- Make sure there are no extra spaces
- Restart your dev server: `npm run dev`

### Can't upload images
- Verify the `wardrobe-images` bucket is **public**
- Check storage policies are set correctly
- Look at browser console for specific errors

### Login not working
- Verify email auth is enabled in Supabase
- Check if user exists in Authentication → Users
- Try creating a new user through the Supabase dashboard

### Tables not showing up
- Re-run the `schema.sql` in SQL Editor
- Check for any error messages in the SQL Editor

---

## 📊 Monitoring Your App

### View Database Data
- **Table Editor** → Click on `profiles` or `wardrobe_items`
- See all your data in a spreadsheet-like view

### View Uploaded Images
- **Storage** → `wardrobe-images` bucket
- Browse all uploaded files

### View Users
- **Authentication** → **Users**
- See all registered users, when they signed up, etc.

### View Logs
- **Logs** → Choose log type (Database, Auth, Storage)
- Debug issues in real-time

---

## 🚀 Deployment

Your app is ready to deploy! Supabase works seamlessly with:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- **Any hosting platform**

Just make sure to add your environment variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 🎨 Next Steps

1. **Customize your app:**
   - Add more categories
   - Add outfit combinations
   - Add AI-powered suggestions

2. **Invite users:**
   - Share your app URL
   - Users can sign up themselves
   - Manage them from the Supabase dashboard

3. **Monitor usage:**
   - Check your Supabase dashboard regularly
   - Free tier is very generous, but keep an eye on limits

---

## 📚 Useful Links

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Dashboard](https://app.supabase.com/)
- [Next.js + Supabase Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

---

**Need help?** Check the Supabase docs or create an issue on GitHub!
