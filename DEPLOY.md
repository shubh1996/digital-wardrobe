# How to Deploy "Digital Wardrobe"

This app is built with **Next.js** and designed to be mobile-first. You have two main routes for deployment:

---

## Option 1: The "Set & Forget" Method (Recommended)
**Platform:** Vercel (Makers of Next.js)
**Cost:** Free (Hobby Tier)
**Best for:** Trying it out, personal use, zero maintenance.

1.  Push this code to a **GitHub** repository.
2.  Go to [vercel.com](https://vercel.com) and sign up.
3.  Click **"Add New Project"** and select your GitHub repo.
4.  Click **Deploy**.
5.  Done! You'll get a URL like `digital-wardrobe.vercel.app` instantly.

---

## Option 2: The Self-Hosted Method (Advanced)
**Platform:** Any VPS (DigitalOcean, Hetzner, Linode) or Home Server (Raspberry Pi).
**Cost:** ~$4-6/mo (VPS) or Free (Home Server).
**Best for:** Privacy, full control, "cheap" scaling if you have technical skills.

### 1. Build the Docker Image
We have included a `Dockerfile` optimized for production.
```bash
docker build -t wardrobe-app .
```

### 2. Run the Container
```bash
docker run -p 3000:3000 --name wardrobe-container -d wardrobe-app
```
Your app is now running on port 3000!

### 3. Exposing to the World (Cheaply)
If you are running this on a **home server** or a **cheap VPS**, the easiest way to get a secure HTTPS URL without messing with Nginx/Certbot is **Cloudflare Tunnels**.

1.  Sign up for Cloudflare (Free).
2.  Install `cloudflared` on your server.
3.  Run the tunnel pointing to your local port:
    ```bash
    cloudflared tunnel --url http://localhost:3000
    ```
4.  Cloudflare will give you a temporary URL or let you connect your own domain (e.g., `wardrobe.yourname.com`).

---

## Important Note on Data
Currently, this app uses `localStorage` to save your clothes and user accounts.
*   **Data stays on the specific device.** (Phone data won't show on Laptop).
*   **Data is lost if you clear cache.**

**Future Upgrade:** To make this a true "SaaS" where everyone can sign up and sync data, we need to switch from `localStorage` to a real database like **Supabase** or **Firebase**. The UI is ready for it!
