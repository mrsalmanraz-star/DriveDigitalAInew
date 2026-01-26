# Deployment Guide - Job Portal

This guide explains how to deploy this job portal application on any server.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database
- npm or yarn package manager

## Step 1: Download the Code

Download all project files from Replit:
1. Click the three dots menu in the Files panel
2. Select "Download as zip"
3. Extract the zip file on your server

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Set Up Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=postgresql://username:password@host:5432/database_name
SESSION_SECRET=your-secure-random-secret-key-here
NODE_ENV=production
PORT=5000
```

### Environment Variables Explained:
- `DATABASE_URL`: Your PostgreSQL connection string
- `SESSION_SECRET`: A random string for session encryption (use a 32+ character random string)
- `NODE_ENV`: Set to "production" for production deployment
- `PORT`: The port your app will run on (default: 5000)

## Step 4: Set Up the Database

Run the database migrations:

```bash
npm run db:push
```

This will create all required tables in your PostgreSQL database.

## Step 5: Build the Application

```bash
npm run build
```

This creates optimized production files in the `dist` folder.

## Step 6: Start the Application

```bash
npm start
```

The application will be available at `http://your-server:5000`

## Step 7: Set Up Reverse Proxy (Recommended)

For production, use Nginx or Apache as a reverse proxy:

### Nginx Example:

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
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Step 8: Set Up SSL (HTTPS)

Use Let's Encrypt for free SSL certificates:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## Step 9: Process Manager (Keep App Running)

Use PM2 to keep your app running:

```bash
npm install -g pm2
pm2 start npm --name "job-portal" -- start
pm2 startup
pm2 save
```

## White-Label Customization

To customize branding, edit the file:
`client/src/config/site.ts`

```typescript
export const siteConfig = {
  name: "Your Company Name",
  tagline: "Your Tagline",
  description: "Your description here",
  primaryColor: "#your-color",
  
  hero: {
    title: "Your Hero Title",
    subtitle: "Your hero subtitle text",
  },
  
  footer: {
    copyright: "Your Company",
  },
};
```

After editing, rebuild the application:
```bash
npm run build
```

## PWA Installation

The app is a Progressive Web App (PWA). Users can:
- Install it on mobile devices from the browser
- Use it offline for basic functionality
- Get app-like experience on any device

## Database Tables

The application uses these tables:
- `users` - User accounts
- `sessions` - User sessions
- `jobs` - Job listings
- `applications` - Job applications
- `saved_jobs` - Bookmarked jobs

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL is correct
- Ensure PostgreSQL is running
- Check firewall allows database port

### App Won't Start
- Check all environment variables are set
- Verify Node.js version (18+)
- Check logs: `pm2 logs job-portal`

### Assets Not Loading
- Verify build was successful
- Check dist folder exists
- Ensure static files are served correctly

## Support

For technical issues, check the application logs and ensure all environment variables are correctly configured.
