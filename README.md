# Portfolio Hero Section

A modern, premium hero section for a personal portfolio website featuring smooth scroll animations, audio interactions, and a futuristic design aesthetic.

## ✨ Features

- **Full Viewport Hero** - Immersive 100vh landing experience
- **Background Video** - Subtle looping video with neon blue overlay
- **Smooth Scroll Animations** - Text transforms and parallax effects using IntersectionObserver
- **Audio Interactions** - Optional futuristic scroll and hover sounds with mute toggle
- **Profile Integration** - Professional image display with neon glow effect
- **Responsive Design** - Mobile-first approach, works on all devices
- **Accessibility** - WCAG compliant, keyboard navigation, reduced motion support
- **SEO Optimized** - Semantic HTML, meta tags, Open Graph support
- **Performance Focused** - Optimized video loading, efficient animations

## 🎨 Design Philosophy

Inspired by Apple and Vercel landing pages:
- Premium, minimal aesthetic
- Bold typography with generous spacing
- Neon blue accent color (#00d4ff)
- Dark background for focus
- Anti-gravity feel with clean composition

## 🚀 Quick Start

1. **Clone or download this project**

2. **Add your assets** (see assets/README.md):
   - Profile image: `assets/profile.png` ✅ (provided)
   - Background video: `assets/hero-bg.mp4`
   - Audio files: `assets/scroll.mp3`, `assets/hover.mp3`

3. **Open in browser**:
   ```bash
   # Open index.html directly, or use a local server:
   
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using VS Code Live Server extension
   Right-click index.html → "Open with Live Server"
   ```

4. **Visit**: http://localhost:8000

## 📁 Project Structure

```
portfolio_vs/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Scroll effects, audio, interactions
├── assets/
│   ├── README.md       # Asset guidelines
│   ├── profile.png     # Your profile image
│   ├── hero-bg.mp4     # Background video (to add)
│   ├── hero-bg.webm    # Alternative video format (optional)
│   ├── video-poster.jpg # Video placeholder (to add)
│   ├── scroll.mp3      # Scroll sound effect (optional)
│   └── hover.mp3       # Hover sound effect (optional)
└── README.md           # This file
```

## 🎯 Key Components

### 1. Hero Section
- Full viewport height with centered content
- Profile image with neon blue border and glow
- Large bold name with animated gradient
- Uppercase tagline with letter spacing

### 2. Background Video
- Subtle, low-contrast looping video
- Dark overlay with neon blue gradient tint
- Parallax effect on scroll
- Auto-pauses when off-screen for performance

### 3. Scroll Animations
- Content moves up on scroll
- Tagline fades out
- Parallax effect on video
- Smooth transitions using CSS transforms

### 4. Audio System
- Subtle scroll sound (plays once)
- Hover sound on CTA buttons
- Mute/unmute toggle (top right)
- Respects reduced motion preferences

### 5. Call-to-Action Buttons
- Primary: "View Projects" (neon blue, hover effects)
- Secondary: "Resume" (disabled placeholder)
- Smooth scroll to sections
- Accessibility features

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --neon-blue: #00d4ff;        /* Primary accent */
    --dark-bg: #0a0a0a;          /* Background */
    --text-primary: #ffffff;      /* Main text */
    --text-secondary: #b0b0b0;    /* Muted text */
}
```

### Typography
Font: Inter (loaded from Google Fonts)
To change: Update the `@import` in index.html

### Content
Edit in `index.html`:
- Name: Line 53 (`<h1>`)
- Tagline: Lines 57-58 (`<p>`)
- CTA text: Lines 63 & 74

### Animations
Adjust timing in `styles.css`:
```css
:root {
    --transition-fast: 0.2s ease;
    --transition-smooth: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above (default)
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

All breakpoints maintain functionality and aesthetics.

## ♿ Accessibility Features

- Semantic HTML5 structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus visible states
- Reduced motion media query support
- High contrast mode support
- Screen reader friendly

## 🔧 Browser Support

- Chrome/Edge: ✅ (Latest 2 versions)
- Firefox: ✅ (Latest 2 versions)
- Safari: ✅ (Latest 2 versions)
- Mobile browsers: ✅ (iOS Safari, Chrome Mobile)

## 📊 Performance Tips

1. **Video Optimization**:
   - Keep video under 5MB
   - Use H.264 codec for MP4
   - Compress with HandBrake (Quality: 22-24)

2. **Image Optimization**:
   - Use WebP format for profile image
   - Compress to under 200KB
   - Provide 2x version for retina displays

3. **Audio Files**:
   - Keep under 50KB each
   - Use MP3 at 64kbps
   - Optional: provide OGG alternative

## 🚀 Deployment

### Option 1: Netlify
1. Drag and drop folder to Netlify
2. Done! Free hosting with HTTPS

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts

### Option 3: GitHub Pages
1. Push to GitHub repository
2. Enable Pages in Settings
3. Select branch and folder

## 🔮 Future Enhancements

- [ ] Add more portfolio sections (projects, skills, contact)
- [ ] Implement dark/light mode toggle
- [ ] Add custom cursor effects
- [ ] Integrate with CMS for content management
- [ ] Add blog section
- [ ] Implement contact form with validation
- [ ] Add project filtering and search
- [ ] Integrate analytics

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Credits

- Design inspiration: Apple, Vercel
- Fonts: Google Fonts (Inter)
- Icons: Inline SVG (Feather Icons style)

## 📞 Support

For questions or issues:
1. Check the assets/README.md for asset guidelines
2. Review browser console for errors
3. Ensure all file paths are correct
4. Test with browser dev tools (F12)

---

**Built with ❤️ for Hema Satya Nikhil**

*Crafting Pixels, Coding Dreams – Where Design Meets Tech.*
