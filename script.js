const images = [
    { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', title: 'Mountain Peak' },
    { url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800', title: 'Modern City' },
    { url: 'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=800', title: 'Deep Forest' }
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const title = document.getElementById('lightboxTitle');

images.forEach(img => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<img src="${img.url}">`;
    div.onclick = () => {
        lightbox.classList.add('active');
        lightboxImg.src = img.url;
        title.innerText = img.title;
    };
    gallery.appendChild(div);
});

// Close function
lightbox.onclick = (e) => {
    if(e.target !== lightboxImg) lightbox.classList.remove('active');
};