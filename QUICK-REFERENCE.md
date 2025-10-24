# ⚡ Quick Command Reference

## 🚀 Deploy to Vercel (Fastest)

```bash
# Install Vercel CLI (one-time)
npm install -g vercel

# Navigate to project
cd roster-stepper-app

# Login (one-time)
vercel login

# Deploy!
vercel

# Deploy to production
vercel --prod
```

## 🧪 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📤 GitHub Deployment

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote
git remote add origin https://github.com/USERNAME/REPO.git

# Push to GitHub
git push -u origin main

# Then connect on Vercel dashboard
```

## 🔄 Update Deployed App

```bash
# Make your changes in app/page.js

# Commit changes
git add .
git commit -m "Updated stepper flow"

# Push (auto-deploys)
git push

# OR use Vercel CLI
vercel --prod
```

## 🌐 Access Your App

After deployment, you'll get URLs like:

- **Preview**: `https://roster-stepper-app-xxx.vercel.app`
- **Production**: `https://roster-stepper-app.vercel.app`
- **Custom**: `https://yourdomain.com` (set in dashboard)

## 📦 Useful Vercel Commands

```bash
# List all deployments
vercel ls

# View deployment logs
vercel logs [deployment-url]

# Remove a deployment
vercel rm [deployment-name]

# Link to existing project
vercel link

# Get project info
vercel inspect [deployment-url]

# Set environment variable
vercel env add

# Pull environment variables
vercel env pull
```

## 🎯 One-Line Deploy

For the absolute fastest deployment:

```bash
npx vercel
```

No installation needed! This will:
1. Download Vercel CLI temporarily
2. Login (if needed)
3. Deploy your app
4. Give you a live URL

## 🆘 Quick Fixes

**Permission denied for npm install -g?**
```bash
sudo npm install -g vercel
```

**Want to skip prompts?**
```bash
vercel --yes
```

**Deploy specific directory?**
```bash
vercel --cwd /path/to/roster-stepper-app
```

**Force new deployment?**
```bash
vercel --force
```

## 🎨 Quick Customization

**Change primary color from blue to purple:**
- Find: `bg-blue-600`
- Replace with: `bg-purple-600`
- Do the same for `border-blue-600`, `text-blue-600`

**Add a new step:**
Edit `app/page.js`, line ~11:
```javascript
const steps = [
  { id: 0, name: 'Roster Info', description: 'Basic information' },
  { id: 1, name: 'Query Builder', description: 'Build SQL query' },
  // ... add your new step here
];
```

## 📱 Share Your App

Once deployed:
```
🔗 Your app: https://your-project.vercel.app
📱 QR Code: Available in Vercel dashboard
📊 Analytics: Project → Analytics tab
🌍 Custom Domain: Project → Settings → Domains
```

---

**That's it! Keep this card handy for quick reference! 🚀**
