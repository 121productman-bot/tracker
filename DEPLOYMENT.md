# 🚀 Deployment Guide for Goal Tracker

## 📋 Prerequisites
- [Vercel Account](https://vercel.com/signup)
- [GitHub Account](https://github.com)
- [Node.js](https://nodejs.org/) (for local development)

## 🎯 Option 1: Frontend Only on Vercel (Recommended for now)

### Step 1: Prepare Your Repository
1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel
1. **Go to [Vercel](https://vercel.com) and sign in**
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Configure the project:**
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. **Click "Deploy"**

### Step 3: Update Backend URLs
After deployment, you'll need to update the production backend URLs in `src/config.js`:

```javascript
production: {
  apiBaseUrl: 'https://your-actual-backend-url.com/api',
  uploadsUrl: 'https://your-actual-backend-url.com/uploads'
}
```

## 🔧 Option 2: Full-Stack on Vercel (Advanced)

### Step 1: Convert Backend to Vercel Functions
Create `api/` directory in your project root:

```bash
mkdir api
```

### Step 2: Create API Routes
Create individual API files in the `api/` directory:

**`api/register.js`:**
```javascript
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  // Your registration logic here
  // Note: You'll need to use a different database solution
  // like Vercel KV, PlanetScale, or Supabase
}
```

**`api/login.js`:**
```javascript
// Similar structure for login
```

### Step 3: Update Vercel Config
```json
{
  "version": 2,
  "functions": {
    "api/*.js": {
      "runtime": "nodejs18.x"
    }
  }
}
```

## 🌐 Backend Deployment Options

### Option A: Railway (Recommended)
1. **Go to [Railway](https://railway.app)**
2. **Connect your GitHub repository**
3. **Deploy your `server.js`**
4. **Get your production URL**
5. **Update `src/config.js` with the new URL**

### Option B: Render
1. **Go to [Render](https://render.com)**
2. **Create a new Web Service**
3. **Connect your GitHub repository**
4. **Set build command**: `npm install`
5. **Set start command**: `node server.js`
6. **Deploy and get your URL**

### Option C: Heroku
1. **Install Heroku CLI**
2. **Create Heroku app**
3. **Deploy with Git**
4. **Set environment variables**

## 📱 Environment Variables

For production, you'll need these environment variables:

```bash
JWT_SECRET=your-secure-secret-key
DATABASE_URL=your-database-connection-string
NODE_ENV=production
```

## 🔄 Update Process

### After Backend Deployment:
1. **Get your production backend URL**
2. **Update `src/config.js`:**
   ```javascript
   production: {
     apiBaseUrl: 'https://your-backend.railway.app/api',
     uploadsUrl: 'https://your-backend.railway.app/uploads'
   }
   ```
3. **Commit and push changes**
4. **Vercel will automatically redeploy**

## 🚨 Important Notes

### Frontend Only Deployment:
- ✅ **Fast deployment**
- ✅ **Free hosting**
- ❌ **No backend functionality**
- ❌ **No database**
- ❌ **No image uploads**

### Full-Stack Deployment:
- ✅ **Complete functionality**
- ✅ **Backend + Frontend**
- ❌ **More complex setup**
- ❌ **Database limitations**
- ❌ **File storage challenges**

## 🎯 Recommended Approach

1. **Start with Frontend Only** on Vercel
2. **Deploy Backend separately** on Railway/Render
3. **Connect them** via environment variables
4. **Test thoroughly** before going live

## 🔍 Troubleshooting

### Common Issues:
- **CORS errors**: Update backend CORS settings
- **API 404**: Check API endpoint URLs
- **Build failures**: Verify build commands
- **Environment variables**: Ensure they're set correctly

### Vercel Build Issues:
- Check build logs in Vercel dashboard
- Verify `package.json` scripts
- Ensure all dependencies are in `dependencies` (not `devDependencies`)

## 📞 Support

If you encounter issues:
1. **Check Vercel deployment logs**
2. **Verify environment variables**
3. **Test API endpoints separately**
4. **Check browser console for errors**

---

**🎉 Your Goal Tracker will be live on Vercel!**
