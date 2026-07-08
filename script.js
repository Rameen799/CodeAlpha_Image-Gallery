/* ========== GALLERY DATA - UPDATE WITH YOUR IMAGES ========== */
const galleryData = [
  // NATURE CATEGORY
  { id: 1, src: 'images/nature/Mountain Peak.jpg', title: 'Mountain Peak', category: 'nature' },
  { id: 2, src: 'images/nature/Forest Trail.jpg', title: 'Forest Trail', category: 'nature' },
  { id: 3, src: 'images/nature/Ocean Waves.jpg', title: 'Ocean Waves', category: 'nature' },
  { id: 4, src: 'images/nature/Sunset Beauty.jpg', title: 'Sunset Beauty', category: 'nature' },
  
  // ARCHITECTURE CATEGORY
  { id: 5, src: 'images/architecture/Urban Lights.jpg', title: 'Urban Lights', category: 'architecture' },
  { id: 6, src: 'images/architecture/Modern Building.jpg', title: 'Modern Building', category: 'architecture' },
  { id: 7, src: 'images/architecture/Street view.jpg', title: 'Street View', category: 'architecture' },
  { id: 8, src: 'images/architecture/City Skyline.jpg', title: 'City Skyline', category: 'architecture' },
  
  // ABSTRACT CATEGORY
  {  id: 9, src: 'images/abstract/Color Play.jpg', title: 'Color Play', category: 'abstract' },
  { id: 10, src: 'images/abstract/Geometric Art.jpg', title: 'Geometric Art', category: 'abstract' },
  { id: 11, src: 'images/abstract/Abstract patterns.jpg', title: 'Abstract Patterns', category: 'abstract' },
  { id: 12, src: 'images/abstract/Digital Art.jpg', title: 'Digital Art', category: 'abstract' },
];

/* ========== STATE VARIABLES ========== */
let currentFilter = 'all'; 
let currentIndex = 0;
let filteredData = [...galleryData];

/* ========== DOM ELEMENTS ========== */
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const imageCounter = document.getElementById('imageCounter');
const themeToggle = document.querySelector('.theme-toggle');
const filterBtns = document.querySelectorAll('.filter-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const closeBtn = document.getElementById('closeBtn');

/* ========== RENDER GALLERY ========== */
function renderGallery() {
  gallery.innerHTML = '';
  
  if (filteredData.length === 0) {
    gallery.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p style="font-size: 1.2rem; font-weight: 500; color: var(--text-light);">
          No images found for this category
        </p>
      </div>
    `;
    return;
  }

  filteredData.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.setAttribute('data-index', index);
    
    div.innerHTML = `
      <img 
        src="${item.src}" 
        alt="${item.title}" 
        loading="lazy"
        onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%22 height=%22100%22%3E%3Crect fill=%22%23e2e8f0%22 width=%22100%22 height=%22100%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2214%22 fill=%22%239ca3af%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImage not found%3C/text%3E%3C/svg%3E'"
      >
      <div class="gallery-overlay">
        <div class="overlay-info">
          <h3>${item.title}</h3>
          <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
        </div>
      </div>
    `;
    
    div.addEventListener('click', () => openLightbox(index));
    gallery.appendChild(div);
  });
}

/* ========== FILTER GALLERY ========== */
function filterGallery(category) {
  currentFilter = category;
  filteredData = category === 'all' ? [...galleryData] : galleryData.filter(item => item.category === category);
  currentIndex = 0;
  renderGallery();
  
  // Smooth scroll to gallery
  setTimeout(() => {
    gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

/* ========== OPEN LIGHTBOX ========== */
function openLightbox(index) {
  currentIndex = index;
  lightbox.classList.add('active');
  updateLightbox();
  document.body.style.overflow = 'hidden';
}

/* ========== CLOSE LIGHTBOX ========== */
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
}

/* ========== UPDATE LIGHTBOX ========== */
function updateLightbox() {
  const item = filteredData[currentIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.title;
  imageCounter.textContent = `${currentIndex + 1} / ${filteredData.length}`;
}

/* ========== NAVIGATION FUNCTIONS ========== */
function nextImage() {
  currentIndex = (currentIndex + 1) % filteredData.length;
  updateLightbox();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + filteredData.length) % filteredData.length;
  updateLightbox();
}

/* ========== THEME TOGGLE ========== */
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
  
  // Update icon
  const icon = themeToggle.textContent;
  themeToggle.textContent = icon === '🌙' ? '☀️' : '🌙';
}

/* ========== EVENT LISTENERS ========== */

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    filterBtns.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    filterGallery(e.target.dataset.filter);
  });
});

// Theme toggle
themeToggle.addEventListener('click', toggleTheme);

// Lightbox navigation
prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);
closeBtn.addEventListener('click', closeLightbox);

/* ========== KEYBOARD NAVIGATION ========== */
document.addEventListener('keydown', (e) => {
  // Only if lightbox is open
  if (!lightbox.classList.contains('active')) return;
  
  switch(e.key) {
    case 'ArrowRight':
      e.preventDefault();
      nextImage();
      break;
    case 'ArrowLeft':
      e.preventDefault();
      prevImage();
      break;
    case 'Escape':
      e.preventDefault();
      closeLightbox();
      break;
  }
});

/* ========== CLOSE LIGHTBOX ON BACKGROUND CLICK ========== */
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

/* ========== TOUCH SWIPE SUPPORT ========== */
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

lightbox.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50; // Minimum distance for swipe
  if (touchStartX - touchEndX > swipeThreshold) {
    nextImage(); // Swipe left = next image
  } else if (touchEndX - touchStartX > swipeThreshold) {
    prevImage(); // Swipe right = previous image
  }
}

/* ========== LOAD THEME PREFERENCE ========== */
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  } else {
    themeToggle.textContent = '🌙';
  }
}

/* ========== LAZY LOADING ========== */
const observerOptions = {
  root: null,
  rootMargin: '50px',
  threshold: 0.01
};

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    }
  });
}, observerOptions);

/* ========== UTILITY FUNCTIONS ========== */

// Preload images for smooth navigation
function preloadImage(src) {
  const img = new Image();
  img.src = src;
}

// Get image statistics
function getGalleryStats() {
  return {
    totalImages: galleryData.length,
    categories: [...new Set(galleryData.map(img => img.category))],
    categoryCounts: {
      nature: galleryData.filter(img => img.category === 'nature').length,
      architecture: galleryData.filter(img => img.category === 'architecture').length,
      abstract: galleryData.filter(img => img.category === 'abstract').length
    }
  };
}

/* ========== INITIALIZATION ========== */
function init() {
  // Load theme
  loadTheme();
  
  // Render initial gallery
  renderGallery();
  
  // Log gallery stats
  console.log('🎨 Gallery Initialized');
  console.log('Stats:', getGalleryStats());
  
  // Preload images for better performance
  galleryData.forEach(item => {
    preloadImage(item.src);
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ========== DEBUGGING / CONSOLE COMMANDS ========== */
// Log available commands in console
console.log(`
🎨 Image Gallery - Available Commands:
  - filterGallery('nature')        : Filter by category
  - filterGallery('architecture')
  - filterGallery('abstract')
  - filterGallery('all')
  - openLightbox(0)                : Open lightbox at index
  - toggleTheme()                  : Toggle dark/light mode
  - getGalleryStats()              : View gallery statistics
`);