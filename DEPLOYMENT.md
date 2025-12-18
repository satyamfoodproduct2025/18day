# 🚀 Deployment Guide - Library Work Automate

## 📱 Live Demo URL (Sandbox)
**Current Development Server**: https://3000-i9eqga9o9on2tcoaynzrc-cc2fbc16.sandbox.novita.ai

⚠️ **Note**: This sandbox URL is temporary. For permanent deployment, follow the Cloudflare Pages deployment instructions below.

## 🌐 Cloudflare Pages Deployment

### Prerequisites
1. Cloudflare account (free tier works)
2. Cloudflare API token configured in the Deploy tab
3. Git repository (already pushed to GitHub)

### Step 1: Setup Cloudflare API Key
1. Go to the **Deploy** tab in the sidebar
2. Create a Cloudflare API token from your Cloudflare dashboard
3. Configure the token in the Deploy tab

### Step 2: Deploy to Cloudflare Pages

```bash
# Navigate to project directory
cd /home/user/webapp

# Build the project
npm run build

# Deploy to Cloudflare Pages
npx wrangler pages deploy dist --project-name library-automation
```

### Production URL
After deployment, your app will be available at:
- **Production**: `https://library-automation.pages.dev`
- **Branch deployments**: `https://main.library-automation.pages.dev`

## 📋 Manual Deployment Steps

If you prefer manual deployment through Cloudflare Dashboard:

1. **Login to Cloudflare Dashboard**
   - Go to https://dash.cloudflare.com/
   - Navigate to Pages

2. **Create New Project**
   - Click "Create a project"
   - Connect your GitHub repository: `satyamfoodproduct2025/18day`
   - Select `main` branch

3. **Build Settings**
   ```
   Build command: npm run build
   Build output directory: dist
   Root directory: /
   Environment variables: (none required)
   ```

4. **Deploy**
   - Click "Save and Deploy"
   - Wait for build to complete (~1-2 minutes)

## 🔧 Environment Setup

### Required Permissions
The application requires these browser permissions to function:
- **Location/GPS**: For attendance geofencing
- **Camera**: For QR code scanning

### Browser Compatibility
- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari (iOS 14.5+)
- ❌ Internet Explorer (Not supported)

## 📱 Testing After Deployment

### Test GPS Functionality
1. Open the deployed URL on a mobile device
2. Login as Owner
3. Grant location permission when prompted
4. System should detect and set your location

### Test QR Scanner
1. Login as Student
2. Click "Mark Attendance"
3. Grant camera permission when prompted
4. Camera should open for QR scanning

## 🎯 Owner Credentials
```
Mobile: 6201530654
Password: Avinash
```

## 🔐 Security Notes
- All sensitive operations require admin password
- Student passwords are auto-generated
- QR codes include timestamp and location validation
- GPS accuracy depends on device capabilities

## 📊 Database (Future Enhancement)
Currently using in-memory storage. For production, integrate:
- Cloudflare D1 (SQLite) for relational data
- Cloudflare KV for key-value storage
- Cloudflare R2 for file storage

## 🐛 Troubleshooting

### GPS Not Working
- Ensure HTTPS connection (required for geolocation API)
- Check browser location permissions
- Try on a different device

### Camera Not Opening
- Grant camera permissions in browser
- Ensure HTTPS connection
- Check browser compatibility

### Build Errors
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

## 📞 Support
For deployment issues, check:
- GitHub Repository: https://github.com/satyamfoodproduct2025/18day
- Cloudflare Pages Docs: https://developers.cloudflare.com/pages/

## 🎉 Success Checklist
- ✅ Code pushed to GitHub
- ✅ Local development server working
- ✅ Build process successful
- ⏳ Cloudflare API key configured (pending)
- ⏳ Deployed to Cloudflare Pages (pending)
- ⏳ GPS tested on live URL (pending)
- ⏳ Camera tested on live URL (pending)
