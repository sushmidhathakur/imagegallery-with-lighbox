# 📸 Prismatic Image Gallery

A modern, responsive image gallery with lightbox functionality featuring a professional brown and black color scheme with glassmorphic effects.

## 🌟 Features

### Gallery Display
- **Responsive Grid Layout** - Automatically adapts to different screen sizes
- **Smooth Animations** - Staggered fade-in effects for gallery items
- **Hover Effects** - Elevated cards with glow effects and image zoom
- **Glass Morphism** - Modern frosted glass appearance with backdrop blur
- **Professional Color Scheme** - Warm brown (#d4a574) and black tones

### Lightbox Modal
- **Full-Screen Image View** - High-quality image display
- **Image Navigation** - Next/Previous buttons for browsing
- **Keyboard Support** - Arrow keys and Escape for quick navigation
- **Touch Support** - Swipe gestures for mobile devices
- **Image Counter** - Shows current image number and total count
- **Image Titles** - Display image names in the lightbox

### Design
- **Separate Images** - Each image is visually distinct and clearly separated
- **Advanced Shadows** - Multi-layered shadow effects for depth
- **Smooth Transitions** - Cubic-bezier animations for natural motion
- **Mobile Optimized** - Fully responsive from 320px to 4K displays
- **Accessibility** - Semantic HTML and keyboard navigation

## 📁 Project Structure

```
image-gallery/
├── index.html      # HTML structure and markup
├── styles.css      # All styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

### File Descriptions

**index.html**
- Semantic HTML5 structure
- External CSS and JavaScript links
- Image gallery container
- Lightbox modal structure

**styles.css**
- CSS custom properties (variables) for colors
- Responsive grid system
- Hover effects and animations
- Lightbox styling
- Mobile breakpoints at 768px and 480px

**script.js**
- Image data array with URLs and titles
- Gallery generation logic
- Lightbox open/close functions
- Navigation between images
- Keyboard event handling
- Touch swipe support

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required
- No dependencies or external libraries

### Installation

1. **Download or Clone**
   ```bash
   # Clone the repository
   git clone <repository-url>
   
   # Or download the files manually
   ```

2. **File Structure**
   - Place all three files (index.html, styles.css, script.js) in the same directory

3. **Open in Browser**
   - Double-click `index.html` or
   - Right-click → Open with → Select your browser or
   - Use a local server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js (if you have it)
     npx http-server
     ```

4. **Access the Gallery**
   - Navigate to `http://localhost:8000` in your browser

## 💻 Usage

### Viewing Images
- **Click** on any image to open the lightbox
- **Next Image** - Click right arrow or press `→` key
- **Previous Image** - Click left arrow or press `←` key
- **Close Lightbox** - Click X button, press `Escape`, or click outside the image
- **Mobile Swipe** - Swipe left or right on the image

### Image Navigation

| Action | Keyboard | Touch |
|--------|----------|-------|
| Next Image | `→` (Right Arrow) | Swipe Left |
| Previous Image | `←` (Left Arrow) | Swipe Right |
| Close | `Esc` | Tap X or Outside |

## 🎨 Customization

### Adding Your Own Images

Edit the `images` array in `script.js`:

```javascript
const images = [
    { 
        id: 1, 
        url: 'https://your-image-url.jpg', 
        title: 'Your Image Title' 
    },
    { 
        id: 2, 
        url: 'https://another-image-url.jpg', 
        title: 'Another Title' 
    },
    // Add more images...
];
```

**Image URL Sources:**
- Local files: `./images/photo1.jpg`
- External URLs: `https://example.com/image.jpg`
- Free image services: Unsplash, Pexels, Pixabay

### Changing Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --color-primary: #d4a574;        /* Brown accent color */
    --color-secondary: #8b6f47;      /* Dark brown */
    --color-tertiary: #3e3e3e;       /* Gray */
    --color-dark: #1a1410;           /* Dark background */
    --color-darker: #0d0a08;         /* Darker background */
    --color-text-light: #f5f1ed;     /* Light text */
    --color-text-muted: #a89f95;     /* Muted text */
}
```

### Modifying Grid Layout

Change the gallery grid in `styles.css`:

```css
.gallery {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 30px;
}
```

- `280px` - Minimum card width (increase for larger cards)
- `30px` - Gap between cards (increase for more spacing)

### Adjusting Animation Speed

Modify transition times in `styles.css`:

```css
:root {
    --transition-smooth: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-fast: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
```

Lower values = faster animations (0.2s is quicker than 0.4s)

## 📱 Responsive Breakpoints

The gallery is fully responsive with breakpoints at:

- **Desktop** - 1024px and above
- **Tablet** - 768px to 1023px
- **Mobile** - 480px to 767px
- **Small Mobile** - Below 480px

Each breakpoint adjusts:
- Grid column count
- Card sizes
- Font sizes
- Spacing and gaps
- Button sizes

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` | Next Image |
| `←` | Previous Image |
| `Esc` | Close Lightbox |

## 🔄 Browser Support

| Browser | Status |
|---------|--------|
| Chrome | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Edge | ✅ Full Support |
| Opera | ✅ Full Support |
| IE 11 | ❌ Not Supported |

**Note:** All modern browsers (2020+) are fully supported. Mobile browsers (iOS Safari, Chrome Mobile) work perfectly.

## 🎯 Features Breakdown

### Visual Effects
- ✨ Glassmorphic design with backdrop blur
- 🌟 Smooth hover animations
- 🎬 Staggered fade-in animations
- 💫 Multi-layered glow shadows
- 📐 Responsive grid system

### Functionality
- 🖱️ Click to open/close
- ⌨️ Keyboard navigation
- 📱 Touch/swipe support
- 🔢 Image counter
- 🏷️ Image titles

### Performance
- ⚡ No dependencies
- 🚀 Fast loading
- 📦 Lightweight (~50KB total)
- 🔄 Smooth 60fps animations
- 📸 Lazy-loaded images

## 🛠️ Troubleshooting

### Images Not Showing
**Problem:** Images appear broken
- **Solution 1:** Check image URLs are correct and accessible
- **Solution 2:** Ensure images are in the correct format (JPG, PNG, WebP)
- **Solution 3:** For local images, use relative paths like `./images/photo.jpg`

### Animations Not Working
**Problem:** Gallery looks static
- **Solution 1:** Clear browser cache (Ctrl+Shift+Delete)
- **Solution 2:** Check if CSS file is loading (open DevTools F12)
- **Solution 3:** Ensure all three files are in the same directory

### Lightbox Not Opening
**Problem:** Clicking images doesn't open lightbox
- **Solution 1:** Check if script.js is loaded (open DevTools → Console)
- **Solution 2:** Verify JavaScript is enabled in browser settings
- **Solution 3:** Check browser console for errors (F12 → Console tab)

### Mobile Issues
**Problem:** Buttons too small on mobile
- **Solution:** The gallery auto-adjusts at 768px breakpoint
- **Solution:** Try rotating device or zooming out if needed

## 📝 Code Examples

### Adding Images Programmatically
```javascript
// Add new image to gallery
images.push({
    id: 10,
    url: 'https://new-image.jpg',
    title: 'New Image'
});

// Regenerate gallery
generateGallery();
```

### Changing Grid Columns
```css
/* 2 columns on desktop */
.gallery {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
}

/* 4 columns on desktop */
.gallery {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
```

### Custom Image Source
```javascript
// Replace with your image service
const images = [
    { 
        id: 1, 
        url: 'https://api.example.com/images/1', 
        title: 'API Image' 
    }
];
```

## 🎓 Learning Resources

### HTML Structure
- MDN Web Docs - HTML Guide
- W3Schools - HTML Tutorial

### CSS & Animations
- MDN Web Docs - CSS Animations
- CSS-Tricks - Complete Guide to Grid

### JavaScript
- MDN Web Docs - JavaScript Guide
- JavaScript.info - Modern JavaScript

## 📄 License

This project is free to use and modify for personal and commercial projects.

## 🤝 Contributing

Found a bug or have a suggestion?
1. Test the issue in multiple browsers
2. Document the steps to reproduce
3. Share any error messages from DevTools

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the Customization section
3. Inspect browser console (F12) for errors
4. Verify all files are in the same directory

## 🎉 Getting More Images

### Free Stock Photo Services
- **Unsplash** - https://unsplash.com
- **Pexels** - https://pexels.com
- **Pixabay** - https://pixabay.com
- **Upsplash** - https://unsplash.com/napi/photos/random
- **LoremPicsum** - https://picsum.photos

### How to Use
1. Find images you like
2. Copy the image URL
3. Paste into the `images` array in `script.js`

## 📊 Performance Tips

1. **Optimize Images**
   - Use compressed images (JPG for photos, PNG for graphics)
   - Target image size: 500x400px or similar aspect ratio
   - Keep file size under 500KB per image

2. **Use CDN**
   - Host images on a CDN for faster loading
   - Examples: Cloudinary, Imgix, Fastly

3. **Lazy Loading**
   - Images load when clicked, not on page load
   - Already optimized in this gallery

## 🚀 Deployment

### Deploy to GitHub Pages
1. Push files to GitHub repository
2. Enable GitHub Pages in repository settings
3. Access at `username.github.io/repo-name`

### Deploy to Netlify
1. Drag and drop folder to Netlify
2. Get instant live URL
3. Automatic updates on push

### Deploy to Vercel
1. Connect GitHub repository
2. Vercel auto-deploys on push
3. Free SSL and CDN included

## 📈 Future Enhancements

Potential features to add:
- [ ] Image filtering/categories
- [ ] Search functionality
- [ ] Dark/Light mode toggle
- [ ] Download image button
- [ ] Image sharing to social media
- [ ] Fullscreen mode
- [ ] Zoom in/out on image
- [ ] Auto-play slideshow

## ✅ Checklist

Before deploying:
- [ ] All images URLs are working
- [ ] Gallery displays correctly on mobile
- [ ] Lightbox opens and closes
- [ ] Navigation arrows work
- [ ] Keyboard shortcuts work
- [ ] No console errors (F12)

## 📚 File Size Reference

- index.html - ~1.5 KB
- styles.css - ~18 KB
- script.js - ~4 KB
- **Total** - ~23.5 KB (without images)

## 🎨 Gallery at a Glance

```
┌─────────────────────────────────┐
│     PRISMATIC IMAGE GALLERY     │
├─────────────────────────────────┤
│  ┌────────┐  ┌────────┐  ┌─────┐
│  │ Image  │  │ Image  │  │ ...  │
│  │   1    │  │   2    │  │      │
│  └────────┘  └────────┘  └─────┘
│  ┌────────┐  ┌────────┐  ┌─────┐
│  │ Image  │  │ Image  │  │ ...  │
│  │   3    │  │   4    │  │      │
│  └────────┘  └────────┘  └─────┘
└─────────────────────────────────┘

Click any image to open fullscreen lightbox
Use arrows/swipe to navigate
Press Esc to close
```

## 🎯 Quick Start Summary

1. Download all 3 files
2. Keep them in the same folder
3. Open index.html in browser
4. Customize images in script.js
5. Adjust colors in styles.css
6. Done! 🎉

---

**Made with ❤️ for image enthusiasts**

*Last Updated: 2024*
*Version: 1.0*