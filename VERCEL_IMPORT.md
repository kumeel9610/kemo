# Vercel Deployment Guide for Kemo Project

## Quick Setup Steps

### 1. **Import Project to Vercel**

In the Vercel UI during import:
- **Project Name**: `kemo`
- **Root Directory**: `./frontend`
- **Framework Preset**: Next.js

### 2. **Build & Development Settings**

Leave defaults or configure:
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Install Command**: `npm install`
- **Development Command**: `npm run dev`

### 3. **Environment Variables**

Add in Vercel Project Settings → Environment Variables:

```
REACT_APP_SUPABASE_URL=https://ebpdlfweiojtqwrragzc.supabase.co
REACT_APP_SUPABASE_PUBLISHABLE_KEY=sb_publishable_iWrgmkO_JJrNJ01hXiHOpg_JCZKVSX3
```

Optionally add for backend integration:
```
NEXT_PUBLIC_API_URL=https://ebpdlfweiojtqwrragzc.supabase.co/rest/v1/
```

### 4. **Branch Configuration**

- **Production Branch**: `main`
- **Deploy Preview**: On all branches

## Project Structure

Your project has multiple components:
```
kemo/
├── frontend/          ← Deploy to Vercel
├── backend/           ← Deploy separately (Railway, Render, Heroku, etc.)
├── edge-api/          ← Cloudflare Workers (optional)
└── desktop/           ← Desktop app (Electron)
```

Only the `frontend/` will be deployed to Vercel.

## After Deployment

### Access Your Frontend
- URL: `https://kemo.vercel.app` (or custom domain)
- Auto-deploys on every push to `main`

### Deploy Backend Separately
The backend Express API needs separate hosting:
- **Recommended**: Railway, Render, Heroku, or AWS EC2
- **Environment**: Node.js 18+
- **Port**: 3000 (or your setting)

### Connect Frontend to Backend
Update `NEXT_PUBLIC_API_URL` in Vercel to point to your backend:
```
NEXT_PUBLIC_API_URL=https://your-backend-api.com
```

## Troubleshooting

### Build Fails with "next: command not found"
- Check `Root Directory` is set to `./frontend`
- Ensure Next.js is in `frontend/package.json` dependencies

### Environment Variables Not Working
- Prefix with `NEXT_PUBLIC_` to expose to browser
- Restart deployment after adding variables
- Check variable names match your code

### API Calls Failing
- Verify `NEXT_PUBLIC_API_URL` points to correct backend
- Check backend CORS settings allow Vercel domain
- Use browser dev tools to see actual API calls

## Working with Vercel in Development

### Local Testing
```bash
# Test locally before pushing
cd frontend
npm install
npm run dev
# Visit http://localhost:3000
```

### Push to Deploy
```bash
git push origin main
# Vercel auto-deploys after push
```

### View Deployment Logs
- Vercel Dashboard → Deployments tab
- Click on latest deployment for live logs
- Check "Build Logs" for build errors
- Check "Function Logs" for runtime errors

## Advanced Configuration

### Custom Domain
1. Go to Vercel Project → Settings → Domains
2. Add your custom domain
3. Update DNS records per Vercel instructions

### Preview Deployments
- Every pull request gets a preview URL
- Share for feedback before merging to main
- Auto-deleted when PR is closed

### Rollback Failed Deployment
1. Go to Deployments tab
2. Click previous successful deployment
3. Click "Redeploy"

## Connecting to Backend

### Update API Base URL
For Next.js in `frontend/pages/api/` or components:

```javascript
// 1. Using environment variable
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// 2. Making API calls
const response = await fetch(`${API_URL}/orders`);
```

### Example: Fetch Orders from Backend
```javascript
// frontend/pages/orders.js
import { useEffect, useState } from 'react';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    fetch(`${apiUrl}/orders`)
      .then(res => res.json())
      .then(data => setOrders(data.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Orders</h1>
      {orders.map(order => (
        <div key={order.id}>{order.customer_name}</div>
      ))}
    </div>
  );
}
```

## Backend Deployment Options

### Option 1: Railway (Recommended)
- Easy deployment
- Free tier with $5/month
- Excellent integrations

```bash
npm install -g railway
railway login
cd backend
railway up
```

### Option 2: Render
- Free tier with automatic suspension
- App restarts every 15 minutes if inactive
- Good for low-traffic projects

### Option 3: Heroku (Deprecated but still works)
- Free tier removed but still has paid options
- Good documentation

### Option 4: AWS EC2
- Most control
- Pay-as-you-go pricing

## Next Steps

1. ✅ Fill in Root Directory: `./frontend`
2. ✅ Review and confirm environment variables
3. ✅ Click "Deploy"
4. ⏳ Wait for first deploy (~3-5 minutes)
5. 🔗 Deploy backend separately
6. 🔗 Connect frontend API to backend URL