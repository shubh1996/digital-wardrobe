# Digital Wardrobe - Quick Start Guide

## 🚀 Get Started in 5 Minutes!

### 1. Add Environment Variable (CRITICAL!)

Add this to your `.env.local` file (or Vercel if deployed):

```env
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-from-supabase
```

**Get it from**: Supabase Dashboard > Settings > API > service_role key

### 2. Run Database Migration

In Supabase SQL Editor, run:
1. Contents of `supabase/migration-fix-policies.sql`
2. Contents of `supabase/fix-recursion.sql`

### 3. Create Admin User

**Option A**: Supabase Dashboard > Authentication > Users > Add user
- Email: `admin@wardrobe.ai`
- Set password
- Done! (Profile auto-created)

**Option B**: Sign up via app, then run:
```sql
UPDATE profiles SET is_admin = true WHERE email = 'your-email@example.com';
```

### 4. Start Using!

```bash
npm run dev
# Open http://localhost:3000
```

Or deploy to Vercel and access your production URL.

---

## 📚 Full Documentation

- **Setup Instructions**: See [SETUP.md](./SETUP.md)
- **User Guide**: See [USER_GUIDE.md](./USER_GUIDE.md)
- **Production Readiness**: See [PRODUCTION_READINESS.md](./PRODUCTION_READINESS.md)

---

## ⚡ Quick Reference

### For Admins

**Create User:**
1. Go to Admin Panel
2. Enter name, email, password
3. Click "Create User"

**Make Someone Admin:**
1. Find user in list
2. Click "⭐ Make Admin"

**Delete User:**
1. Find user in list
2. Click "🗑️ Delete"
3. Confirm

### For Users

**Login**: Enter email and password at `/login`

**Signup**: Click "Sign Up" on login page

**Access Features:**
- My Closet: Manage wardrobe
- Outfits: Create outfit combinations
- Search: Find items
- Profile: Update account info

---

## 🆘 Common Issues

| Issue | Fix |
|-------|-----|
| Admin panel shows errors | Add `SUPABASE_SERVICE_ROLE_KEY` to env |
| Can't create profile (500 error) | Run database migration SQL files |
| Infinite recursion error | Run `fix-recursion.sql` |
| Build fails | Ensure `turbopack: {}` in `next.config.ts` |

---

## ✅ Ready for Production?

- [ ] Environment variables set
- [ ] Database migration completed
- [ ] First admin user created
- [ ] Tested creating/deleting users
- [ ] Shared USER_GUIDE.md with team

**All checked?** You're ready to go! 🎉

---

*For detailed help, see the full documentation files.*
