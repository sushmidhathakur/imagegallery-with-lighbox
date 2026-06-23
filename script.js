// ===== IMAGE DATA WITH REAL URLs =====
const images = [
    { 
        title: 'Mountain Peak',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=700&fit=crop'
    },
    { 
        title: 'Alpine Explorer',
        url:'https://www.nationalparks.nsw.gov.au/-/media/npws/images/environment/alpine/kosciuszko-alpine-01.jpg'
    },
    {   
        title: 'Ocean Waves',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&h=700&fit=crop'
    },
    { 
        title: 'City Lights',
        url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=900&h=700&fit=crop'
    },
    { 
        title: 'Desert Sand',
        url: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=900&h=700&fit=crop'
    },
    { 
        title: 'Forest Nature',
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&h=700&fit=crop'
    },
    { 
        title: 'Sunset Valley',
        url: 'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=900&h=700&fit=crop'
    },
    { 
        title: 'Lake Serenity',
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=700&fit=crop'
    },
    { 
        title: 'Coastal Beauty',
        url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=900&h=700&fit=crop'
    }
];

// ===== DOM ELEMENTS =====
const gallery = document.getElementById('gallery');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const modalCurrent = document.getElementById('modalCurrent');
const modalTotal = document.getElementById('modalTotal');

let currentIndex = 0;

// ===== GENERATE GALLERY =====
function generateGallery() {
    gallery.innerHTML = '';
    
    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${image.url}" alt="${image.title}" class="gallery-item-image" loading="lazy">
            <div class="gallery-item-overlay">
                <div class="gallery-item-title">${image.title}</div>
            </div>
        `;
        
        item.addEventListener('click', () => openModal(index));
        gallery.appendChild(item);
    });
    
    modalTotal.textContent = images.length;
}

// ===== MODAL FUNCTIONS =====
function openModal(index) {
    currentIndex = index;
    const image = images[index];
    
    modal.classList.add('active');
    modalImage.src = image.url;
    modalTitle.textContent = image.title;
    modalCurrent.textContent = index + 1;
    
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    updateModal();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateModal();
}

function updateModal() {
    const image = images[currentIndex];
    
    // Fade effect
    modalImage.style.opacity = '0.5';
    
    setTimeout(() => {
        modalImage.src = image.url;
        modalTitle.textContent = image.title;
        modalCurrent.textContent = currentIndex + 1;
        modalImage.style.opacity = '1';
    }, 150);
}

// ===== EVENT LISTENERS =====
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);
modalPrev.addEventListener('click', prevImage);
modalNext.addEventListener('click', nextImage);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    
    switch(e.key) {
        case 'ArrowRight':
            nextImage();
            break;
        case 'ArrowLeft':
            prevImage();
            break;
        case 'Escape':
            closeModal();
            break;
    }
});

// Touch swipe support
let touchStartX = 0;
let touchEndX = 0;

modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

modal.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const threshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > threshold) {
        if (diff > 0) nextImage();
        else prevImage();
    }
}

// Add smooth transition for image
const style = document.createElement('style');
style.textContent = `
    .modal-image {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', generateGallery);
