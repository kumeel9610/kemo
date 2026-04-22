import { execSync } from 'child_process';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.vercel' });

const VERCEL_TOKEN = process.env.VERCEL_TOKEN;
const VERCEL_PROJECT_ID = process.env.VERCEL_PROJECT_ID;

if (!VERCEL_TOKEN || !VERCEL_PROJECT_ID) {
  console.error('❌ Missing Vercel configuration in .env.vercel');
  console.log('Please ensure VERCEL_TOKEN and VERCEL_PROJECT_ID are set');
  process.exit(1);
}

async function deployToVercel(production = false) {
  try {
    console.log(`🚀 Deploying to Vercel ${production ? '(Production)' : '(Preview)'}...\n`);

    // Check if Vercel CLI is installed
    try {
      execSync('vercel --version', { stdio: 'pipe' });
    } catch (error) {
      console.error('❌ Vercel CLI not found. Install with: npm install -g vercel');
      process.exit(1);
    }

    // Set Vercel token
    process.env.VERCEL_TOKEN = VERCEL_TOKEN;

    // Deploy command
    const deployCommand = production ? 'vercel --prod' : 'vercel';
    const result = execSync(deployCommand, {
      stdio: 'inherit',
      cwd: process.cwd()
    });

    console.log('\n✅ Deployment completed successfully!');
    console.log('Check your Vercel dashboard for deployment status.');

  } catch (error) {
    console.error('\n❌ Deployment failed:', error.message);
    process.exit(1);
  }
}

// Check command line arguments
const production = process.argv.includes('--prod') || process.argv.includes('production');

deployToVercel(production);