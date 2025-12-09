# 👔 Digital Wardrobe

A modern, mobile-first web application for managing your wardrobe digitally. Upload photos of your clothes, organize them by category, and manage your collection with ease.

**Powered by Supabase** - 100% free backend with database, authentication, and storage!

## ✨ Features

- 📸 **Photo Upload & Storage**: Upload and manage photos of your clothing items
- 🏷️ **Smart Categorization**: Organize items by type, color, season, brand
- 🔍 **Filter & Search**: Easily find items in your wardrobe
- 👤 **Multi-User Support**: Admin panel for managing multiple user profiles
- 🔐 **Secure Authentication**: Email/password login with Supabase Auth
- 💾 **Cloud Database**: All data stored securely in Supabase (PostgreSQL)
- 📱 **Mobile-First Design**: Optimized for mobile devices with responsive design
- 🆓 **100% Free**: No credit card required, generous free tier

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Supabase account ([Sign up free](https://supabase.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/shubh1996/digital-wardrobe.git
   cd digital-wardrobe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase** (5 minutes)
   
   Follow the detailed guide: **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)**
   
   Quick version:
   - Create a project at [supabase.com](https://supabase.com)
   - Copy your project URL and anon key
   - Run the SQL schema from `supabase/schema.sql`
   - Create a storage bucket named `wardrobe-images`

4. **Configure environment variables**
   
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Project Structure

```
digital-wardrobe/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── admin/        # Admin panel
│   │   ├── login/        # Login page
│   │   ├── profile/      # User profile
│   │   └── upload/       # Upload interface
│   ├── components/       # Reusable UI components
│   ├── contexts/         # React contexts (Auth, Wardrobe)
│   └── lib/              # Utilities and Supabase client
├── supabase/
│   └── schema.sql        # Database schema
├── public/               # Static assets
└── SUPABASE_SETUP.md     # Detailed setup guide
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules with custom design system
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Deployment**: Vercel (recommended) or any Next.js host

## 🔥 Why Supabase?

| Feature | Supabase (Free) | Firebase (Free) |
|---------|----------------|-----------------|
| Database | 500 MB PostgreSQL | 1 GB NoSQL |
| Storage | 1 GB | 5 GB |
| Bandwidth | 2 GB/month | 10 GB/month |
| **Query Power** | ✅ Full SQL | ❌ Limited queries |
| **Cost** | 100% Free | Free tier limits |
| **Credit Card** | ❌ Not required | ❌ Not required |

**Result**: Better database, easier queries, completely free! 🎉

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Click "Deploy"

3. **Done!** Your app is live 🚀

### Other Hosting Options

- **Netlify**: Works great with Next.js
- **Railway**: Free tier available
- **Fly.io**: Good for global deployment

## 📊 Database Schema

### Tables

**profiles**
- User information and admin status
- Automatically created on signup

**wardrobe_items**
- Clothing items with images and metadata
- Linked to user profiles

### Storage

**wardrobe-images** bucket
- Public read access
- User-specific upload permissions
- Organized by user ID

## 🔐 Security

- **Row Level Security (RLS)**: Users can only access their own data
- **Storage Policies**: Users can only upload/delete their own images
- **Authentication**: Secure email/password auth via Supabase
- **Admin Controls**: Special permissions for admin users

## 🎯 Free Tier Limits

With Supabase free tier, you get:
- **500 MB database** = ~5,000-10,000 clothing items
- **1 GB storage** = ~1,000-2,000 high-quality images
- **2 GB bandwidth/month** = ~20,000 page views
- **Unlimited users**
- **Unlimited API requests**

**Perfect for personal use and small communities!**

## 📝 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🆘 Need Help?

- **Setup Issues**: Check [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)
- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Create an Issue**: [GitHub Issues](https://github.com/shubh1996/digital-wardrobe/issues)

---

**Made with ❤️ using Next.js and Supabase**
