# 🚀 OriGlena Deployment Guide

**Author:** JARJISH ALAM

---

## Quick Deploy to Netlify

### Step 1: Prepare Your Repositorygit init
git add .
git commit -m "Initial commit by JARJISH ALAM"
git branch -M main
git remote add origin 
git push -u origin main
### Step 2: Deploy on Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" > "Import an existing project"
3. Connect to GitHub and select your repository
4. Build settings (auto-detected from netlify.toml):
   - Build command: `npm run build`
   - Publish directory: `build`
5. Add environment variables:REACT_APP_GEMINI_API_KEY = <your_key>
REACT_APP_SUPABASE_URL = <your_url>
REACT_APP_SUPABASE_ANON_KEY = <your_key>6. Click "Deploy site"

---

## Quick Deploy to Vercel

### Step 1: Push to GitHub (same as above)

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configuration (auto-detected from vercel.json):
- Framework: Create React App
- Build command: `npm run build`
- Output directory: `build`
5. Add environment variables (same as Netlify)
6. Click "Deploy"

---

## Environment Variables

### Get Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com)
2. Click "Get API Key"
3. Create new API key
4. Copy the key

### Setup Supabase
1. Visit [Supabase](https://supabase.com)
2. Create new project
3. Go to Project Settings > API
4. Copy:
- Project URL → `REACT_APP_SUPABASE_URL`
- anon/public key → `REACT_APP_SUPABASE_ANON_KEY`

---

## Local Development
Install dependenciesnpm installCreate .env file (copy from .env.example)cp .env.example .envAdd your keys to .envnano .envStart development servernpm startBuild for productionnpm run build
---

## Testing Before Deploy
Build locallynpm run buildTest buildnpx serve -s buildOpen http://localhost:3000
---

## Troubleshooting

### Build fails on deployment
- Check all environment variables are set
- Verify API keys are valid
- Check Node version (should be 18+)

### App shows blank screen
- Check browser console for errors
- Verify environment variables in deployment platform
- Check Supabase project is active

### API not working
- Verify Gemini API key is valid
- Check API quotas/limits
- Verify Supabase credentials

---

## Post-Deployment

### Custom Domain (Netlify)
1. Go to Domain settings
2. Add custom domain
3. Follow DNS configuration instructions

### Custom Domain (Vercel)
1. Go to Domains tab
2. Add domain
3. Follow DNS setup

---

**Built with ❤️ by JARJISH ALAM**

For issues, check the logs on your deployment platform.
