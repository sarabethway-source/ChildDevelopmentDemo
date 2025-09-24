# How to Deploy One Up IQ to the Web

## Option 1: Netlify (Recommended - Easiest)

1. **Go to [netlify.com](https://netlify.com)** and sign up for a free account
2. **Drag and drop** the entire `ChildDevelopmentApp` folder onto the Netlify deploy area
3. **Your site will be live instantly** with a random URL like `https://amazing-app-123456.netlify.app`
4. **Optional**: Change the site name in Netlify settings to something like `oneup-iq`

## Option 2: Vercel

1. **Go to [vercel.com](https://vercel.com)** and sign up
2. **Click "New Project"**
3. **Upload your folder** or connect to GitHub
4. **Deploy** - Your site will be live at `https://your-app.vercel.app`

## Option 3: GitHub Pages

1. **Create a GitHub account** if you don't have one
2. **Create a new repository** called `oneup-iq`
3. **Upload all files** from the ChildDevelopmentApp folder
4. **Go to Settings** → Pages
5. **Enable GitHub Pages** with source "Deploy from a branch" → main
6. **Your site will be at** `https://yourusername.github.io/oneup-iq`

## Option 4: Firebase Hosting

1. **Install Firebase CLI**: `npm install -g firebase-tools`
2. **Login**: `firebase login`
3. **Initialize**: `firebase init hosting`
4. **Deploy**: `firebase deploy`

## Files Needed for Deployment

Your deployment should include:
- `web-version.html` (main app)
- `index.html` (landing page)
- `README.md` (documentation)

## After Deployment

1. **Test the live site** to ensure everything works
2. **Share the URL** with others
3. **Monitor usage** if the hosting service provides analytics
4. **Update as needed** by re-uploading files

## Custom Domain (Optional)

Most hosting services allow you to connect a custom domain like `www.oneupiq.com` for a more professional look.

