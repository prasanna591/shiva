const workItems = [
    {
        id: 1,
        title: 'Fashion Brand Reel',
        category: 'Content Shoot',
        video: 'https://videos.pexels.com/video-files/854946/854946-hd_1920_1080_25fps.mp4',
        poster: 'https://images.pexels.com/photos/854946/pexels-photo-854946.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    },
    {
        id: 2,
        title: 'Product Launch Edit',
        category: 'Video Editing',
        video: 'https://videos.pexels.com/video-files/3284512/3284512-hd_1920_1080_30fps.mp4',
        poster: 'https://images.pexels.com/photos/3284512/pexels-photo-3284512.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    },
    {
        id: 3,
        title: 'Restaurant Campaign',
        category: 'Social Media Management',
        video: 'https://videos.pexels.com/video-files/4160694/4160694-hd_1920_1080_30fps.mp4',
        poster: 'https://images.pexels.com/photos/4160694/pexels-photo-4160694.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    },
    {
        id: 4,
        title: 'Fitness Content Series',
        category: 'Content Shoot',
        video: 'https://videos.pexels.com/video-files/4761639/4761639-hd_1920_1080_30fps.mp4',
        poster: 'https://images.pexels.com/photos/4761639/pexels-photo-4761639.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    },
    {
        id: 5,
        title: 'Tech Product Reel',
        category: 'Video Editing',
        video: 'https://videos.pexels.com/video-files/5032943/5032943-hd_1920_1080_30fps.mp4',
        poster: 'https://images.pexels.com/photos/5032943/pexels-photo-5032943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    },
    {
        id: 6,
        title: 'Lifestyle Brand',
        category: 'Social Media Management',
        video: 'https://videos.pexels.com/video-files/2587504/2587504-hd_1920_1080_30fps.mp4',
        poster: 'https://images.pexels.com/photos/2587504/pexels-photo-2587504.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    }
];

const grid = document.getElementById('work-grid');

function renderWork() {
    grid.innerHTML = workItems.map(item => `
        <div class="work-item reveal" data-video="${item.video}" data-poster="${item.poster}">
            <img src="${item.poster}" alt="${item.title}" class="work-thumb" loading="lazy" decoding="async">
            <div class="work-overlay">
                <div class="work-category">${item.category}</div>
                <div class="work-title">${item.title}</div>
            </div>
            <div class="play-btn" aria-label="Play video">
                <div class="play-icon">▶</div>
            </div>
        </div>
    `).join('');
}

renderWork();

const lightbox = document.getElementById('video-lightbox');
const closeBtn = document.getElementById('close-lightbox');
const lightboxVideo = document.getElementById('lightbox-video');

function openLightbox(videoSrc, posterSrc) {
    lightboxVideo.poster = posterSrc;
    lightboxVideo.src = videoSrc;
    lightboxVideo.setAttribute('webkit-playsinline', '');
    lightboxVideo.setAttribute('playsinline', '');
    lightboxVideo.load();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Autoplay after a short delay to ensure the lightbox is visible
    setTimeout(() => {
        const playPromise = lightboxVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Autoplay blocked - user must click play (normal browser behavior)
                lightboxVideo.muted = true;
                lightboxVideo.play().catch(() => {});
            });
        }
    }, 300);
}

grid.addEventListener('click', (e) => {
    const item = e.target.closest('.work-item');
    if (!item) return;
    e.preventDefault();
    e.stopPropagation();
    openLightbox(item.getAttribute('data-video'), item.getAttribute('data-poster'));
});

function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('autoplay');
    lightboxVideo.src = '';
    lightboxVideo.load();
    document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

lightboxVideo.addEventListener('error', (e) => {
    console.warn('Video load error:', lightboxVideo.error);
    // Show poster instead of hiding completely
    lightboxVideo.style.display = 'block';
});

lightboxVideo.addEventListener('loadedmetadata', () => {
    lightboxVideo.style.display = 'block';
});

/* Navbar scroll */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* Mobile nav */
const toggle = document.getElementById('mobile-toggle');
const navLinks = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('active');
    toggle.querySelectorAll('span').forEach(s => s.classList.toggle('active', open));
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        toggle.querySelectorAll('span').forEach(s => s.classList.remove('active'));
    });
});

/* Contact form */
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Sending...';
    setTimeout(() => {
        btn.textContent = 'Message Sent!';
        btn.style.background = '#22c55e';
        setTimeout(() => {
            btn.textContent = original;
            btn.style.background = '';
            form.reset();
        }, 2000);
    }, 1000);
});

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear();

/* Stagger delays for work items */
document.querySelectorAll('.work-item.reveal').forEach((el, i) => {
    el.style.setProperty('--delay', `${i * 0.12}s`);
});

/* Scroll reveal */
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));