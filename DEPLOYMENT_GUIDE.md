# Complete Deployment Guide - Job Portal

This guide covers everything from downloading the code to publishing on various hosting platforms.

---

## Step 1: Download Your Code (ZIP File)

### From Replit:
1. In the Files panel (left side), click the three dots (...)
2. Select **"Download as zip"**
3. Save the file to your computer
4. Extract the ZIP file

### What's Included:
- Complete source code
- All configuration files
- package.json with all dependencies listed
- Database schema files

---

## Step 2: Install Dependencies

After extracting the ZIP, open terminal in that folder:

```bash
npm install
```

This will automatically install ALL dependencies listed in package.json.

---

## Step 3: Environment Setup

Create a `.env` file in the root folder:

```env
DATABASE_URL=postgresql://username:password@host:5432/database_name
SESSION_SECRET=generate-a-random-32-character-string-here
NODE_ENV=production
PORT=5000
```

### Generate SESSION_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Step 4: Database Setup

You need a PostgreSQL database. Options:

### Free PostgreSQL Providers:
1. **Neon** (neon.tech) - Free tier available
2. **Supabase** (supabase.com) - Free tier available
3. **ElephantSQL** (elephantsql.com) - Free tier available
4. **Railway** (railway.app) - Free tier available

### After Getting Database URL:
```bash
npm run db:push
```

---

## Step 5: Build the Application

```bash
npm run build
```

---

## Step 6: Start the Application

```bash
npm start
```

App runs at: `http://localhost:5000`

---

# HOSTING OPTIONS (Step-by-Step)

---

## Option A: Replit (Easiest)

1. Your app is already on Replit
2. Click the **"Publish"** button (top right)
3. Follow the prompts
4. Your app gets a free `.replit.app` URL
5. Done! Replit handles everything automatically

---

## Option B: Railway.app

### Step 1: Create Account
- Go to railway.app
- Sign up with GitHub

### Step 2: Create New Project
- Click "New Project"
- Select "Deploy from GitHub repo" or "Empty Project"

### Step 3: Add PostgreSQL
- Click "New" > "Database" > "PostgreSQL"
- Copy the DATABASE_URL from Variables tab

### Step 4: Deploy Code
- If using GitHub: Connect your repo
- If uploading: Use Railway CLI

### Step 5: Set Environment Variables
- Go to your service > Variables
- Add:
  - `DATABASE_URL` (from PostgreSQL service)
  - `SESSION_SECRET` (generate random string)
  - `NODE_ENV=production`

### Step 6: Deploy
- Railway auto-deploys on push
- Get your URL from Settings > Domains

---

## Option C: Render.com

### Step 1: Create Account
- Go to render.com
- Sign up with GitHub

### Step 2: Create PostgreSQL Database
- New > PostgreSQL
- Choose Free tier
- Copy the "External Database URL"

### Step 3: Create Web Service
- New > Web Service
- Connect your GitHub repo
- Settings:
  - Build Command: `npm install && npm run build`
  - Start Command: `npm start`

### Step 4: Add Environment Variables
- Add DATABASE_URL, SESSION_SECRET, NODE_ENV

### Step 5: Deploy
- Click "Create Web Service"
- Wait for build to complete
- Get your .onrender.com URL

---

## Option D: Vercel

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login
```bash
vercel login
```

### Step 3: Deploy
```bash
vercel
```

### Step 4: Add Environment Variables
- Go to Vercel Dashboard > Your Project > Settings > Environment Variables
- Add DATABASE_URL, SESSION_SECRET, NODE_ENV

### Step 5: Redeploy
```bash
vercel --prod
```

---

## Option E: DigitalOcean App Platform

### Step 1: Create Account
- Go to digitalocean.com
- Create account

### Step 2: Create App
- Click "Create" > "Apps"
- Connect GitHub repo or upload code

### Step 3: Add Database
- Add Resource > Database > PostgreSQL

### Step 4: Configure
- Set build command: `npm run build`
- Set run command: `npm start`
- Add environment variables

### Step 5: Deploy
- Click "Create Resources"
- Wait for deployment
- Get your URL

---

## Option F: VPS (DigitalOcean/Linode/AWS EC2)

### Step 1: Create Server
- Create Ubuntu 22.04 server
- SSH into server

### Step 2: Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 3: Install PostgreSQL
```bash
sudo apt install postgresql postgresql-contrib
sudo -u postgres createuser --interactive
sudo -u postgres createdb jobportal
```

### Step 4: Upload Code
```bash
scp -r your-project-folder user@your-server-ip:/var/www/jobportal
```

### Step 5: Install Dependencies
```bash
cd /var/www/jobportal
npm install
npm run build
```

### Step 6: Create .env file
```bash
nano .env
# Add your environment variables
```

### Step 7: Setup PM2 (Process Manager)
```bash
sudo npm install -g pm2
pm2 start npm --name "jobportal" -- start
pm2 startup
pm2 save
```

### Step 8: Setup Nginx
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/jobportal
```

Add:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/jobportal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 9: Add SSL (HTTPS)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## Option G: Heroku

### Step 1: Install Heroku CLI
```bash
npm install -g heroku
```

### Step 2: Login
```bash
heroku login
```

### Step 3: Create App
```bash
heroku create your-app-name
```

### Step 4: Add PostgreSQL
```bash
heroku addons:create heroku-postgresql:mini
```

### Step 5: Set Environment Variables
```bash
heroku config:set SESSION_SECRET=your-secret-here
heroku config:set NODE_ENV=production
```

### Step 6: Deploy
```bash
git push heroku main
```

### Step 7: Run Database Setup
```bash
heroku run npm run db:push
```

---

# White-Label Customization

Edit `client/src/config/site.ts` to change branding:

```typescript
export const siteConfig = {
  name: "Your Company Name",
  tagline: "Your Tagline",
  description: "Your description",
  
  hero: {
    title: "Your Hero Title",
    subtitle: "Your subtitle",
  },
};
```

Then rebuild:
```bash
npm run build
```

---

# PWA (Progressive Web App)

Your app is already a PWA! Users can:
- Install on Android/iOS from browser
- Use offline
- Get app-like experience

---

# Troubleshooting

### "Cannot find module" error
```bash
rm -rf node_modules
npm install
```

### Database connection failed
- Check DATABASE_URL is correct
- Ensure database server is running
- Check firewall/network access

### Build failed
- Check Node.js version (need 18+)
- Clear cache: `npm cache clean --force`

### App crashes on start
- Check all environment variables are set
- Check logs: `pm2 logs` or hosting platform logs
