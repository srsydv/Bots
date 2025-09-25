# 🚀 Railway Deployment Guide for Shrish Finance Manager Bot

## Prerequisites
- GitHub account
- Railway account (free at railway.com)
- Your manager private key
- RPC URL for Sepolia testnet

## Step 1: Prepare Your Repository

1. **Create a new GitHub repository** for your bot:
   ```bash
   # Navigate to your bots folder
   cd UI/bots
   
   # Initialize git repository
   git init
   git add .
   git commit -m "Initial commit: Manager bot for Railway deployment"
   
   # Create GitHub repository and push
   # (Follow GitHub's instructions to create repo and push)
   ```

## Step 2: Deploy on Railway

### Option A: Deploy from GitHub (Recommended)

1. **Go to [Railway.app](https://railway.app)**
2. **Sign up/Login** with your GitHub account
3. **Click "Deploy from GitHub Repo"**
4. **Select your repository** containing the manager bot
5. **Railway will auto-detect** it's a Node.js project

### Option B: Deploy with Railway CLI

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**:
   ```bash
   railway login
   ```

3. **Deploy from bots directory**:
   ```bash
   cd UI/bots
   railway deploy
   ```

## Step 3: Configure Environment Variables

1. **In Railway Dashboard**, go to your project
2. **Click on "Variables" tab**
3. **Add these environment variables**:

   ```
   RPC_URL=https://eth-sepolia.g.alchemy.com/v2/jROdUKjJxmz2XYwNpS5Ik
   MANAGER_PK=your_actual_manager_private_key_here
   VAULT_ADDRESS=0x3cd0145707C03316B48f8A254c494600c30ebf8d
   DEBOUNCE_SECONDS=90
   POLL_RETRY_MS=5000
   NODE_ENV=production
   ```

   ⚠️ **IMPORTANT**: Replace `your_actual_manager_private_key_here` with your real manager private key!

## Step 4: Monitor Your Bot

1. **Check deployment logs** in Railway dashboard
2. **Monitor health endpoint**: `https://your-app.railway.app/health`
3. **View real-time logs** in Railway dashboard

## Step 5: Verify Bot is Working

1. **Check health endpoint**:
   ```bash
   curl https://your-app.railway.app/health
   ```

2. **Expected response**:
   ```json
   {
     "status": "healthy",
     "timestamp": "2024-01-XX...",
     "service": "shrish-finance-manager-bot",
     "botStatus": "idle"
   }
   ```

3. **Monitor logs** for deposit events and investIdle calls

## 🔧 Configuration Files Created

- `package.json` - Node.js dependencies and scripts
- `railway.toml` - Railway deployment configuration
- `health-check.js` - Health monitoring endpoint
- `railway-env-template.txt` - Environment variables template

## 🚨 Security Notes

1. **Never commit private keys** to GitHub
2. **Use Railway's secure environment variables**
3. **Consider using a hardware wallet** for production
4. **Monitor bot activity** regularly

## 📊 Monitoring & Alerts

Railway provides:
- **Real-time logs** and monitoring
- **Automatic restarts** on crashes
- **Health checks** every 5 minutes
- **Deployment history** and rollbacks

## 🔄 Updates & Maintenance

1. **Push changes to GitHub** → Railway auto-deploys
2. **Update environment variables** in Railway dashboard
3. **Monitor logs** for any issues
4. **Scale resources** as needed

## 🆘 Troubleshooting

### Bot not starting?
- Check environment variables are set correctly
- Verify RPC URL is accessible
- Check manager private key format

### Health check failing?
- Ensure PORT environment variable is set
- Check if express server is starting properly

### Transaction failures?
- Verify vault address is correct
- Check manager has proper permissions
- Monitor gas prices and network congestion

## 📞 Support

- **Railway Docs**: https://docs.railway.app
- **Railway Discord**: https://discord.gg/railway
- **Railway Support**: Available in dashboard

---

🎉 **Your DeFi vault manager bot is now running on Railway!**
