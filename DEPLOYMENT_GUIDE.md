# Deployment Guide

## Your App URLs

### Production URL (Share this with your team):
```
https://digital-wardrobe-nu.vercel.app
```

### Preview URLs (For testing only):
- Git branch deployments: `https://digital-wardrobe-git-[branch]-shubh-mehtas-projects-ead95d73.vercel.app`
- These are automatically created by Vercel for each git push

---

## Making Your App Publicly Accessible

If your app is asking for Vercel login, follow these steps:

### Step 1: Disable Password Protection

1. **Go to Vercel Dashboard**: https://vercel.com/dashboard
2. **Find your project**: Click on `digital-wardrobe`
3. **Go to Settings**: Click the "Settings" tab
4. **Find Deployment Protection**:
   - Look for "Deployment Protection" or "Password Protection" section
   - Or check under "Security" settings

5. **Disable Protection**:
   - Toggle OFF any password protection
   - Especially for **Production** deployments
   - Click "Save"

### Step 2: Verify Public Access

1. **Open incognito window** in your browser
2. **Go to**: https://digital-wardrobe-nu.vercel.app
3. **You should see**: The login page of your app (not Vercel login)
4. **If still protected**: Check Vercel settings again

---

## Environment Variables for Deployment

Make sure these are set in Vercel:

### Required Variables:

1. **Go to**: Vercel Dashboard > Your Project > Settings > Environment Variables

2. **Add these**:

| Variable | Value | Where to Get It |
|----------|-------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase URL | Supabase Dashboard > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your anon key | Supabase Dashboard > Settings > API |
| `SUPABASE_SERVICE_ROLE_KEY` | Your service role key | Supabase Dashboard > Settings > API > service_role |

3. **Select Environments**: Check all three boxes:
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. **Click "Save"**

---

## Deploying Updates

### Automatic Deployment (Recommended)

Vercel automatically deploys when you push to GitHub:

```bash
git add .
git commit -m "Your update message"
git push
```

Wait 2-3 minutes, and your changes are live!

### Manual Deployment

If automatic deployment is not working:

```bash
# Install Vercel CLI (one time only)
npm install -g vercel

# Deploy
vercel --prod
```

---

## Custom Domain (Optional)

Want a custom domain like `wardrobe.yourcompany.com`?

### Steps:

1. **Go to Vercel Dashboard** > Your Project > Settings > Domains
2. **Add your domain**: Click "Add"
3. **Follow DNS instructions**: Vercel will show you what DNS records to add
4. **Wait for verification**: Usually takes 5-60 minutes
5. **Done!** Your app is now at your custom domain

---

## Troubleshooting Deployment

### Issue: App requires Vercel login

**Solution**:
1. Disable deployment protection in Vercel settings
2. Use the main production URL (not git-based preview URLs)

### Issue: Changes not showing after deployment

**Solution**:
1. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
2. Clear browser cache
3. Wait 5 minutes for CDN to update

### Issue: Environment variables not working

**Solution**:
1. Check they're set in Vercel dashboard
2. Make sure "Production" environment is checked
3. Redeploy after adding variables

### Issue: Build fails

**Solution**:
1. Check build logs in Vercel dashboard
2. Ensure `npm run build` works locally first
3. Check that all dependencies are in `package.json`

### Issue: 500 errors after deployment

**Solution**:
1. Check Vercel Function logs
2. Verify environment variables are set
3. Make sure Supabase database migration was run

---

## Monitoring Your Deployment

### Vercel Dashboard

Check these regularly:

1. **Deployments**: See recent deployments and their status
2. **Analytics**: View page views and performance
3. **Logs**: Check for errors in serverless functions
4. **Usage**: Monitor bandwidth and function invocations

### Supabase Dashboard

Monitor your database:

1. **Database > Tables**: View data
2. **Logs**: Check for API errors
3. **Auth > Users**: See active users
4. **API**: Monitor request count

---

## Security Notes

### ⚠️ Never Commit These:

- ❌ `.env.local` file
- ❌ Service role key
- ❌ Any passwords or secrets

### ✅ Always:

- ✅ Use environment variables
- ✅ Keep service role key secret
- ✅ Use `.gitignore` for sensitive files
- ✅ Enable HTTPS (Vercel does this automatically)

---

## Getting Help

### Vercel Issues:
- Vercel Documentation: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

### App Issues:
- Check [PRODUCTION_READINESS.md](./PRODUCTION_READINESS.md)
- Check [USER_GUIDE.md](./USER_GUIDE.md) - FAQ section
- Review browser console for errors (F12)

---

## Your Deployment Checklist

Before sharing with your team:

- [ ] App is publicly accessible (no Vercel login required)
- [ ] All environment variables are set in Vercel
- [ ] Database migration has been run
- [ ] First admin user created
- [ ] Tested login/signup flow
- [ ] Admin panel working
- [ ] Custom domain configured (if desired)
- [ ] Team has been given the correct URL

---

## URLs Quick Reference

| Purpose | URL |
|---------|-----|
| **Share with team** | https://digital-wardrobe-nu.vercel.app |
| **GitHub Repo** | https://github.com/shubh1996/digital-wardrobe |
| **Vercel Dashboard** | https://vercel.com/dashboard |
| **Supabase Dashboard** | https://supabase.com/dashboard |

---

**Your app is live at**: https://digital-wardrobe-nu.vercel.app 🚀
