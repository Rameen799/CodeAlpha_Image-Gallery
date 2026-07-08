# 🎨 Modern Image Gallery

A beautiful, responsive, and interactive image gallery built with **HTML**, **CSS**, and **JavaScript**. Features include filtering by categories, lightbox viewer, dark mode, keyboard navigation, and smooth animations.

**Live Demo:** Open `index.html` in your browser

---

## ✨ Features

### Core Features
- ✅ **Responsive Grid Layout** - Auto-adjusts columns based on screen size (Desktop, Tablet, Mobile)
- ✅ **Category Filtering** - Filter by All, Nature, Architecture, or Abstract
- ✅ **Lightbox Viewer** - Full-screen image viewer with smooth animations
- ✅ **Navigation Controls** - Next/Previous buttons and image counter
- ✅ **Hover Effects** - Zoom animations and gradient overlays
- ✅ **Smooth Transitions** - CSS animations throughout the gallery

### Bonus Features
- 🌙 **Dark/Light Mode Toggle** - Switch themes with one click (saves preference)
- ⌨️ **Keyboard Navigation** - Arrow keys (← →) to navigate, ESC to close
- 📱 **Touch Support** - Swipe left/right on mobile devices
- 🎨 **Glassmorphism Design** - Modern frosted glass effect on buttons
- 🚀 **Lazy Loading** - Images load efficiently as needed
- ♿ **Accessibility** - Semantic HTML and ARIA labels

---

## 📁 Project Structure

```
image-gallery/
│
├── index.html           # Main HTML file
├── styles.css           # All styling and animations
├── script.js            # JavaScript functionality
├── README.md            # This file
│
└── images/              # Image folder
    ├── nature/          # Nature category images
    │   ├── Mountain Peak.jpg
    │   ├── Forest Trail.jpg
    │   ├── Ocean Waves.jpg
    │   └── Sunset Beauty.jpg
    │
    ├── architecture/    # Architecture category images
    │   ├── Urban Lights.jpg
    │   ├── Modern Building.jpg
    │   ├── Street view.jpg
    │   └── City Skyline.jpg
    │
    └── abstract/        # Abstract category images
        ├── Color Play.jpg
        ├── Geometric Art.jpg
        ├── Abstract patterns.jpg
        └── Digital Art.jpg
```

---

## 🚀 Quick Start

### Step 1: Download/Clone the Project
```bash
# If using Git
git clone https://github.com/yourusername/image-gallery.git
cd image-gallery
```

### Step 2: Open in Browser
Simply open `index.html` in your web browser:
```bash
# On Windows (PowerShell)
Start-Process index.html

# On Mac
open index.html

# Or just double-click index.html
```

### Step 3: View the Gallery
- 🎨 Explore the beautiful gallery
- 🖱️ Hover over images to see effects
- 🔘 Click to open lightbox
- 🎯 Use filter buttons to browse by category

---

## 💻 Technologies Used

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling, animations, and responsive design |
| **JavaScript (ES6+)** | Interactivity, filtering, and navigation |
| **CSS Grid** | Masonry layout |
| **CSS Flexbox** | Layout alignment |
| **CSS Animations** | Smooth transitions |

---

## 🎮 How to Use

### Browsing Images
1. **View All** - Click "All" button to see all 12 images
2. **Filter by Category** - Click "Nature", "Architecture", or "Abstract"
3. **Hover to Preview** - Hover over any image to see the title and category

### Opening Lightbox
1. **Click any image** to open full-screen view
2. **View counter** shows current position (e.g., "3 / 12")
3. **Smooth zoom animation** plays when opening

### Navigation in Lightbox
| Method | Action |
|--------|--------|
| **❮ ❯ Buttons** | Click to go previous/next |
| **← → Arrow Keys** | Keyboard navigation |
| **Swipe Left/Right** | On mobile/touch devices |
| **ESC Key** | Close lightbox |
| **Click Background** | Close lightbox |

### Theme Toggle
- 🌙 Click the **moon icon** to switch to dark mode
- ☀️ Click the **sun icon** to switch to light mode
- 💾 Your preference is saved automatically

---

## 🎨 Color Scheme

```css
Primary:     #6366f1 (Indigo)
Secondary:   #ec4899 (Pink)
Accent:      #f59e0b (Amber)
Dark BG:     #0f172a (Dark Blue)
Light BG:    #ffffff (White)
```

---

## 📱 Responsive Breakpoints

| Screen Size | Layout |
|-----------|--------|
| **Desktop** (> 768px) | 3 columns |
| **Tablet** (768px) | 2 columns |
| **Mobile** (< 480px) | 1 column |

All elements scale and adapt automatically!

---

## ✏️ Customization Guide

### Add Your Own Images

1. **Add images to folders:**
   ```
   images/nature/your-image.jpg
   images/architecture/your-image.jpg
   images/abstract/your-image.jpg
   ```

2. **Update `script.js`** - Modify the `galleryData` array:
   ```javascript
   const galleryData = [
     { 
       id: 1, 
       src: 'images/nature/your-image.jpg',
       title: 'Your Image Title',
       category: 'nature'
     },
     // ... add more
   ];
   ```

3. **Refresh browser** (F5) to see changes

### Change Colors

Edit the CSS variables in `styles.css`:
```css
:root {
  --primary: #6366f1;        /* Change primary color */
  --secondary: #ec4899;      /* Change secondary color */
  --accent: #f59e0b;         /* Change accent color */
  --bg-dark: #0f172a;        /* Change dark background */
}
```

### Modify Categories

Update filter buttons in `index.html`:
```html
<button class="filter-btn active" data-filter="all">All</button>
<button class="filter-btn" data-filter="your-category">Your Category</button>
```

Then add matching data in `script.js`:
```javascript
{ id: 13, src: 'images/your-category/image.jpg', category: 'your-category' }
```

### Change Gallery Grid

Edit grid columns in `styles.css`:
```css
.gallery {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  /* Change 280px to make items wider/narrower */
}
```

---

## 🔧 File Descriptions

### `index.html`
- Main HTML structure
- Header with title
- Filter buttons and theme toggle
- Gallery grid container
- Lightbox modal
- Links to CSS and JavaScript

**Key sections:**
- `<header>` - Title and description
- `.controls` - Filter buttons and theme toggle
- `.gallery` - Image grid (populated by JS)
- `.lightbox` - Full-screen image viewer

---

### `styles.css`
- Modern, responsive styling
- CSS Grid and Flexbox layouts
- Smooth animations and transitions
- Glassmorphism effects
- Dark mode support
- Mobile responsive design

**Key features:**
- CSS variables for easy theming
- Responsive breakpoints
- Hover effects with transforms
- Staggered animations
- Backdrop blur effects

---

### `script.js`
- Gallery data management
- Dynamic DOM manipulation
- Filter functionality
- Lightbox controls
- Keyboard event handling
- Touch swipe support
- Theme persistence
- Image preloading

**Main functions:**
- `renderGallery()` - Displays images
- `filterGallery(category)` - Filters by category
- `openLightbox(index)` - Opens full-screen view
- `toggleTheme()` - Switches dark/light mode
- `nextImage() / prevImage()` - Navigation

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Edge | ✅ Full Support |
| IE 11 | ⚠️ Limited (CSS Grid issues) |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **F5** | Refresh page |
| **F11** | Toggle full screen |
| **→** | Next image (in lightbox) |
| **←** | Previous image (in lightbox) |
| **ESC** | Close lightbox |

---

## 📊 Gallery Statistics

```
Total Images:      12
Categories:        3 (Nature, Architecture, Abstract)
Images per Category: 4

Images sizes:      1200-1600px width
File format:       JPG
Recommended size:  300-500KB per image
```

---

## 🐛 Troubleshooting

### Images not showing?
- ✅ Check file paths in `script.js` match your folder structure
- ✅ Verify image filenames are spelled correctly (case-sensitive)
- ✅ Ensure image files are in `images/` folder

### Styling not applied?
- ✅ Check `styles.css` is in the same folder as `index.html`
- ✅ Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- ✅ Clear browser cache

### JavaScript not working?
- ✅ Check `script.js` is in the same folder as `index.html`
- ✅ Open browser console (F12) to see errors
- ✅ Verify all brackets `{}` and parentheses `()` are balanced

### Lightbox not opening?
- ✅ Check browser console for JavaScript errors
- ✅ Verify `script.js` file is loaded correctly
- ✅ Try refreshing the page

---

## 📸 Screenshot Examples

### Desktop View
- 3-column responsive grid
- Beautiful gradient header
- Glassmorphism filter buttons
- Smooth hover animations

### Mobile View
- 1-column layout
- Touch-friendly buttons
- Optimized spacing
- Full swipe navigation

### Lightbox
- Full-screen image viewer
- Navigation arrows
- Image counter
- Close button
- Keyboard support

---

## 🎯 CodeAlpha Task 1 - Requirements Checklist

- ✅ Design an image gallery using HTML and CSS layout
- ✅ Use JavaScript for navigation (next/prev buttons, lightbox view)
- ✅ Add hover effects and smooth transitions
- ✅ Ensure responsive design for different screen sizes
- ✅ **BONUS:** Add image filters or categories

---

## 📝 Future Enhancement Ideas

- [ ] Add search functionality
- [ ] Implement lazy loading with Intersection Observer
- [ ] Add image upload feature
- [ ] Create album/collection support
- [ ] Add social sharing buttons
- [ ] Implement image favorites/likes
- [ ] Add image metadata display (camera info, location)
- [ ] Create multiple theme options
- [ ] Add PWA support (offline viewing)
- [ ] Integrate with backend API

---

## 👩‍💻 Author

**Rameen**  
- 🎓 CS Student @ The Islamia University of Bahawalpur
- 🚀 Frontend Development Intern @ CodeAlpha
- 📍 Bahawalpur, Pakistan
- 🔗 [LinkedIn](https://linkedin.com/in/rameen) | [GitHub](https://github.com/Rameen799)

---

## 📄 License

This project is open source and available under the **MIT License**.  
Feel free to use, modify, and distribute this project!

---

## 🙏 Credits

- **Images:** Unsplash, Pexels, Pixabay
- **Design Inspiration:** Modern web design trends
- **Technologies:** HTML5, CSS3, Vanilla JavaScript

---

## 📞 Support

Have questions or found a bug? 

1. Check the **Troubleshooting** section above
2. Open an issue on GitHub
3. Contact: [Your Email]

---

## 🎉 Thank You!

Thanks for using this gallery! If you found it helpful, please:
- ⭐ Star on GitHub
- 🔗 Share with others
- 📸 Showcase your customized version

**Happy Gallery Building!** 🎨✨

---

**Last Updated:** July 2026  
**Version:** 1.0  
**Status:** Complete & Production Ready ✅