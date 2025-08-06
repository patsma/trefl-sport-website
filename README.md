# Trefl Sport Website

A modern sports website built with HTML, CSS, JavaScript, and GSAP animations, optimized for deployment with Vite and Netlify.

## 🚀 Quick Start

### Development

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start development server:**

   ```bash
   npm run dev
   ```

   The site will be available at `http://localhost:3000`

3. **Build for production:**

   ```bash
   npm run build
   ```

4. **Preview production build:**

   ```bash
   npm run preview
   ```

5. **Build and verify for deployment:**
   ```bash
   npm run deploy:build
   ```

## 📦 Deployment to Netlify

### Option 1: Connect Git Repository (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket)
2. Go to [Netlify](https://netlify.com) and sign in
3. Click "New site from Git"
4. Connect your repository
5. Netlify will automatically detect the build settings from `netlify.toml`
6. Click "Deploy site"

### Option 2: Manual Deploy

1. Build the project:

   ```bash
   npm run build
   ```

2. Drag and drop the `dist` folder to Netlify's deploy area

### Option 3: Netlify CLI

1. Install Netlify CLI:

   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:

   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

## 🛠 Technical Details

- **Build Tool:** Vite
- **Animations:** GSAP (TweenMax, MorphSVG, DrawSVG plugins)
- **Styling:** CSS with responsive design
- **JavaScript:** jQuery + custom animations

## 📁 Project Structure

```
trefl-sport-website/
├── css/
│   └── styles.css          # Main stylesheet
├── img/                    # Images and assets
├── js/
│   └── app.js             # Main JavaScript file
├── lib/                   # Third-party libraries (GSAP, jQuery)
├── index.html             # Main HTML file
├── vite.config.js         # Vite configuration
├── netlify.toml           # Netlify deployment config
└── package.json           # Dependencies and scripts
```

## 🎨 Features

- Responsive design for desktop and mobile
- Interactive GSAP animations
- SVG morphing and drawing animations
- Hover effects and transitions
- Optimized for performance

## 🔧 Configuration

### Vite Configuration

The `vite.config.js` file is configured for:

- Static asset handling
- Proper base URL for deployment
- Development server on port 3000

### Netlify Configuration

The `netlify.toml` file includes:

- Build settings
- Headers for performance and security
- Cache control for static assets

## 📱 Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers
- IE11+ (with potential polyfills needed)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.
