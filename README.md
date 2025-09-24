# mygoals - Child Development Tracker

A Progressive Web App (PWA) for tracking child development milestones and activities. Built with modern web technologies and optimized for mobile devices, especially iPhone.

## Features

- 📱 Progressive Web App - Install on your home screen
- 🌙 Beautiful dark theme UI
- 👶 Personalized child profiles
- ✅ Track developmental milestones
- 🎯 Daily activity suggestions
- 📊 Progress visualization
- 💾 Offline support

## Deployment to Vercel

### Prerequisites
1. Create a [Vercel account](https://vercel.com/signup) if you don't have one
2. Install [Git](https://git-scm.com/) if not already installed
3. Install [Vercel CLI](https://vercel.com/cli) (optional)

### Method 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. In your project directory, run:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Confirm the directory
   - Link to existing project or create new
   - Choose a project name
   - Deploy!

### Method 2: Deploy via GitHub

1. Initialize git repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a GitHub repository and push your code:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git branch -M main
   git push -u origin main
   ```

3. Go to [Vercel Dashboard](https://vercel.com/dashboard)
4. Click "New Project"
5. Import your GitHub repository
6. Click "Deploy"

### Method 3: Direct Upload

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Choose "Upload" option
4. Drag and drop your project folder
5. Click "Deploy"

## Local Development

To run locally:

```bash
python3 -m http.server 8000
# or
npx serve
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```
/ChildDevelopmentApp
├── index.html          # Main HTML file
├── app.js             # Application logic
├── styles.css         # Styling
├── manifest.json      # PWA manifest
├── service-worker.js  # Offline support
├── icon-192x192.png   # App icon
├── package.json       # Project metadata
├── vercel.json        # Vercel configuration
└── README.md          # This file
```

## Customization

- Update `manifest.json` to change app name, colors, icons
- Modify `styles.css` for visual customization
- Edit `app.js` to add features or change functionality

## Environment Variables

No environment variables required for basic deployment.

## Support

For issues or questions, please create an issue in the GitHub repository.

## License

MIT License