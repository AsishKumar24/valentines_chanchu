# 🚀 Deploy to Netlify - Step-by-Step Guide

Your Valentine's website is ready to deploy! Follow these steps:

## Option 1: Deploy via Netlify Dashboard (Easiest)

### Step 1: Create a GitHub Repository
1. Go to [GitHub](https://github.com) and create a new repository
2. Name it something like `valentines-website` or `my-valentine`
3. Set it to **Private** (to keep it special!)
4. Don't initialize with README (we already have files)

### Step 2: Push Your Code to GitHub
Open terminal in this project folder and run:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "💕 Valentine's website ready for deployment"

# Add your GitHub repository
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Netlify
1. Go to [Netlify](https://app.netlify.com/)
2. Sign up or log in (you can use GitHub login)
3. Click **"Add new site"** → **"Import an existing project"**
4. Select **GitHub** and authorize Netlify
5. Choose your repository
6. Netlify will auto-detect Next.js settings. Verify:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
7. Click **"Deploy site"**

### Step 4: Wait for Deployment
- Netlify will build and deploy your site (takes 2-3 minutes)
- You'll get a random URL like `random-name-123456.netlify.app`
- You can customize the site name in Site settings → Site details → Change site name

## Option 2: Deploy with Netlify CLI (Advanced)

If you prefer command line:

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## 🎨 Customization After Deployment

### Custom Domain (Optional)
1. Go to your site on Netlify
2. Click **Domain settings**
3. Add a custom domain if you have one
4. Or use the free `.netlify.app` subdomain

### Environment Variables (If Needed)
1. Go to Site settings → Environment variables
2. Add any secrets or API keys (none needed for this project currently)

## ✅ Build Verification

I've already tested the build - it completed successfully! ✨

Your site includes:
- ✅ Photo Pair Memory Game (18 photos)
- ✅ Valentine's Proposal with moving "No" button
- ✅ 3D Memory Lane Carousel (8 photos)
- ✅ Countdown timer
- ✅ Spotify playlist embed
- ✅ Fireworks celebration
- ✅ Custom memories with photo flip cards

## 🔧 Files Created for Deployment

- `netlify.toml` - Netlify configuration
- `next.config.ts` - Updated for static export
- `.gitignore` - Already existed

## 📝 Important Notes

1. **Make sure all your photos are uploaded** before deploying:
   - `/public/game-photos/` - 18 game photos (1.avif to 18.avif)
   - `/public/memory-lane-photos/` - 8 memory lane photos (1.avif to 8.avif)

2. **Update the Spotify playlist** if needed:
   - Edit line 278 in `/src/components/ValentinesProposal.tsx`

3. **Customize the countdown date**:
   - Line 78 in `/src/components/ValentinesProposal.tsx`
   - Currently set to November 15, 2023

## 🎉 After Deployment

Share your special URL with your Valentine! 💕

The site will be live at: `https://your-site-name.netlify.app`

---

Need help? Check [Netlify Docs](https://docs.netlify.com/) or ask me! 😊
