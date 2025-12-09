# 👔 Digital Wardrobe

A modern, mobile-first web application for managing your wardrobe digitally. Upload photos of your clothes, organize them by category, and manage your collection with ease.

## ✨ Features

- 📸 **Photo Upload**: Upload and manage photos of your clothing items
- 🏷️ **Categorization**: Organize items by type, color, season, etc.
- 🔍 **Filter & Search**: Easily find items in your wardrobe
- 👤 **Multi-User Support**: Admin panel for managing multiple user profiles
- 🔐 **Firebase Authentication**: Secure login and user management
- 📱 **Mobile-First Design**: Optimized for mobile devices with responsive design

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project set up ([Create one here](https://console.firebase.google.com/))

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

3. **Set up environment variables**
   
   Copy the example environment file:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then edit `.env.local` and add your Firebase configuration values from the [Firebase Console](https://console.firebase.google.com/):
   - Go to Project Settings > General > Your apps
   - Select your web app or create one
   - Copy the configuration values

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see your app.

## 🔥 Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** (Email/Password provider)
4. Enable **Firestore Database**
5. Enable **Storage**

### 2. Initialize Firebase Hosting

```bash
npx firebase login
npx firebase init hosting
```

Select:
- Use an existing project (select your Firebase project)
- Public directory: `.` (current directory)
- Configure as a single-page app: Yes
- Set up automatic builds with GitHub: Yes (if you want auto-deployment)

### 3. Create `.firebaserc` file

Create a `.firebaserc` file in the project root:

```json
{
  "projects": {
    "default": "your-project-id"
  }
}
```

Replace `your-project-id` with your actual Firebase project ID.

## 🚢 Deployment

### Manual Deployment

```bash
npm run build
npx firebase deploy
```

### Automatic Deployment with GitHub Actions

This project includes a GitHub Actions workflow that automatically deploys to Firebase when you push to the `main` branch.

#### Setup Steps:

1. **Get Firebase Service Account Key**
   ```bash
   npx firebase login
   npx firebase projects:list
   ```
   
   Then generate a service account:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Select your Firebase project
   - Go to IAM & Admin > Service Accounts
   - Create a new service account with "Firebase Hosting Admin" role
   - Create and download a JSON key

2. **Add GitHub Secrets**
   
   Go to your GitHub repository > Settings > Secrets and variables > Actions
   
   Add the following secrets:
   - `FIREBASE_SERVICE_ACCOUNT`: Paste the entire JSON key content
   - `NEXT_PUBLIC_FIREBASE_API_KEY`: Your Firebase API key
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`: Your auth domain
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`: Your project ID
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`: Your storage bucket
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`: Your sender ID
   - `NEXT_PUBLIC_FIREBASE_APP_ID`: Your app ID

3. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Setup Firebase deployment"
   git push origin main
   ```

The GitHub Action will automatically build and deploy your app! 🎉

## 📁 Project Structure

```
digital-wardrobe/
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── admin/        # Admin panel
│   │   ├── login/        # Login page
│   │   ├── profile/      # User profile
│   │   └── upload/       # Upload interface
│   ├── components/       # Reusable components
│   ├── contexts/         # React contexts (Auth, Wardrobe)
│   └── lib/              # Utilities and Firebase config
├── public/               # Static assets
├── .github/workflows/    # GitHub Actions
└── firebase.json         # Firebase configuration
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules with custom design system
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Deployment**: Firebase Hosting
- **CI/CD**: GitHub Actions

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
