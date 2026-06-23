// ===== IMAGE DATA =====
const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop', title: 'Mountain Peak' },
    { id: 2, url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=500&h=400&fit=crop', title: 'Urban Architecture' },
    { id: 3, url: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=500&h=400&fit=crop', title: 'Forest Path' },
    { id: 4, url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=400&fit=crop', title: 'Ocean Waves' },
    { id: 5, url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=500&h=400&fit=crop', title: 'City Lights' },
    { id: 6, url: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=400&fit=crop', title: 'Desert Landscape' },
    { id: 7, url: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=500&h=400&fit=crop', title: 'Autumn Colors' },
    { id: 8, url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=400&fit=crop', title: 'Coastal Beauty' },
    { id: 9, url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop', title: 'Alpine Snow' }
];

// ===== STATE MANAGEMENT =====
let currentImageIndex = 0;

// ===== DOM ELEMENTS =====
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const currentImageSpan = document.getElementById('currentImage');
const totalImagesSpan = document.getElementById('totalImages');

// ===== GALLERY GENERATION =====
function generateGallery() {
    gallery.innerHTML = '';
    
    images.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        galleryItem.innerHTML = `
            <img src="${image.url}" alt="${image.title}">
            <div class="overlay">
                <div class="overlay-icon">🔍</div>
                <span class="overlay-text">${image.title}</span>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openLightbox(index));
        gallery.appendChild(galleryItem);
    });

    totalImagesSpan.textContent = images.length;
}

// ===== LIGHTBOX FUNCTIONS =====
function openLightbox(index) {
    currentImageIndex = index;
    const image = images[index];
    
    lightbox.classList.add('active');
    lightboxImage.src = image.url;
    lightboxTitle.textContent = image.title;
    currentImageSpan.textContent = index + 1;
    
    document.body.style.overflow = 'hidden';
    
    // Add animation class
    const content = document.querySelector('.lightbox-content');
    content.style.animation = 'none';
    setTimeout(() => {
        content.style.animation = 'zoomIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }, 10);
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function navigatePrevious() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightboxImage();
}

function navigateNext() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const image = images[currentImageIndex];
    
    // Fade out effect
    lightboxImage.style.opacity = '0.5';
    
    setTimeout(() => {
        lightboxImage.src = image.url;
        lightboxTitle.textContent = image.title;
        currentImageSpan.textContent = currentImageIndex + 1;
        
        // Fade in effect
        lightboxImage.style.opacity = '1';
    }, 150);
}

// ===== EVENT LISTENERS =====
lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', navigatePrevious);
lightboxNext.addEventListener('click', navigateNext);

// Close lightbox when clicking on backdrop
lightbox.addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    switch(e.key) {
        case 'ArrowLeft':
            navigatePrevious();
            break;
        case 'ArrowRight':
            navigateNext();
            break;
        case 'Escape':
            closeLightbox();
            break;
    }
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            navigateNext(); // Swiped left
        } else {
            navigatePrevious(); // Swiped right
        }
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    generateGallery();
});

// Add smooth transition for image changes
const style = document.createElement('style');
style.textContent = `
    .lightbox-image {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);