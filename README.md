# Roster Stepper Application

A modern, interactive stepper flow for creating roster reports with SQL queries and scheduled delivery.

## Features

- 🎯 6-step wizard flow for roster configuration
- 📊 Visual SQL query builder
- 🔄 Real-time preview and validation
- 📅 Schedule configuration
- 📋 Comprehensive review screen before submission
- ✨ Built with Next.js 14 & Tailwind CSS

## Quick Start

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deploy to Vercel

### Method 1: Deploy via Vercel CLI (Recommended)

1. **Install Vercel CLI globally:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```
Follow the prompts to authenticate (email, GitHub, GitLab, or Bitbucket)

3. **Deploy from the project directory:**
```bash
cd roster-stepper-app
vercel
```

4. **Follow the prompts:**
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? `roster-stepper-app` (or your choice)
   - In which directory is your code located? `./`
   - Want to override settings? **N**

5. **Your app is now deployed!** 🎉
   - You'll get a URL like: `https://roster-stepper-app-xxx.vercel.app`

6. **For production deployment:**
```bash
vercel --prod
```

### Method 2: Deploy via GitHub + Vercel Dashboard

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/roster-stepper-app.git
git push -u origin main
```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Done!** Your app will be live in ~2 minutes

### Method 3: Deploy via Vercel Dashboard (Direct Upload)

1. **Create a zip file of your project:**
```bash
cd roster-stepper-app
zip -r roster-stepper-app.zip . -x "node_modules/*" -x ".next/*"
```

2. **Go to Vercel Dashboard:**
   - Visit [vercel.com/new](https://vercel.com/new)
   - Drag and drop your zip file
   - Click "Deploy"

## Environment Variables (Optional)

If you need environment variables, create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=https://your-api.com
```

Add these in Vercel Dashboard under Project Settings → Environment Variables

## Project Structure

```
roster-stepper-app/
├── app/
│   ├── globals.css       # Global styles with Tailwind
│   ├── layout.js         # Root layout
│   └── page.js           # Main stepper component
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind config
└── postcss.config.js     # PostCSS config
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel

## Customization

### Colors
Edit the colors in `app/page.js`:
- Blue: Primary actions
- Green: Success states
- Slate: Neutral UI elements

### Steps
Modify the `steps` array in `app/page.js` to add/remove steps

### Form Fields
Add more fields in each step's content section

## Support

For issues or questions, please open an issue on GitHub.

## License

MIT
