# Valentine's Day Website 💕

A fun, interactive website to ask someone to be your Valentine!

## Features

- 🎨 Beautiful gradient backgrounds with floating hearts
- 💖 Interactive "Yes/No" buttons (the No button runs away!)
- 🎉 Confetti celebration when they say yes
- 📱 Fully responsive design
- ✨ Smooth animations and transitions

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

### Netlify
1. Run `npm run build`
2. Drag and drop the `dist` folder to [netlify.com/drop](https://app.netlify.com/drop)

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
3. Run `npm run deploy`

## Customization

Edit `src/App.jsx` to customize:
- Messages and text
- Colors and styling
- Animation timing
- Add your own features (photos, music, etc.)

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)

---

Made with ❤️ for someone special
