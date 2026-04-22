# Vercel API Integration

This project includes Vercel API integration for automated deployments and project management.

## Setup

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Link Project (from project root)
```bash
vercel link
# Select your project or use the project ID
```

### 4. Environment Variables
Add to your `.env` file:
```bash
VERCEL_TOKEN=prj_VSrvHoY19tpBDNJZzyK44gR9AVPR
VERCEL_PROJECT_ID=prj_VSrvHoY19tpBDNJZzyK44gR9AVPR
VERCEL_ORG_ID=your_org_id_here
```

## API Usage Examples

### Deploy Project
```bash
vercel --prod
```

### Check Deployment Status
```bash
vercel ls
```

### View Logs
```bash
vercel logs
```

### Environment Variables Management
```bash
# Add environment variable
vercel env add VARIABLE_NAME

# List environment variables
vercel env ls
```

## Automated Deployment Scripts

### Deploy to Production
```bash
npm run deploy:prod
```

### Deploy to Preview
```bash
npm run deploy:preview
```

## Project Configuration

- **Project ID**: `prj_VSrvHoY19tpBDNJZzyK44gR9AVPR`
- **Framework**: Next.js
- **Root Directory**: `./frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `.next`

## API Endpoints

You can also interact with Vercel API directly:

```javascript
const response = await fetch('https://api.vercel.com/v1/projects', {
  headers: {
    'Authorization': `Bearer ${process.env.VERCEL_TOKEN}`
  }
});
```

## Troubleshooting

### Build Fails
- Check `vercel.json` configuration
- Ensure Next.js dependencies are installed
- Verify environment variables

### Deployment Issues
- Check Vercel dashboard for error logs
- Verify project linking: `vercel link`
- Confirm build settings in Vercel dashboard

### Authentication Problems
- Re-login: `vercel logout && vercel login`
- Check token validity
- Verify team permissions