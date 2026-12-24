// ===== ANNIVERSARY SETTINGS (edit these) =====
// The day you became a couple again (month is 0-indexed: 11 = December).
const ANNIVERSARY = { year: 2025, month: 11, day: 22 }; // The Day We Said Yes: December 22, 2025
const TOGETHER_SINCE = new Date(ANNIVERSARY.year, ANNIVERSARY.month, ANNIVERSARY.day, 0, 0, 1).getTime();

// ===== NAVIGATION =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const menuOverlay = document.getElementById('menuOverlay');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
});

function closeMenu() {
    navMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
}
menuOverlay.addEventListener('click', closeMenu);
navLinks.forEach(link => link.addEventListener('click', closeMenu));

// ===== MUSIC =====
window.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('bg-music');
    const btn = document.getElementById('btn');
    const intro = document.getElementById('intro');

    btn.addEventListener('click', () => {
        music.muted = !music.muted;
        btn.textContent = music.muted ? '🔇' : '🔊';
        if (!music.muted) music.play();
    });

    function removeIntro() {
        if (!intro) return;
        intro.style.opacity = '0';
        intro.style.transform = 'translateY(20px)';
        setTimeout(() => intro.parentNode && intro.parentNode.removeChild(intro), 500);
    }
    setTimeout(removeIntro, 5000);
});

// ===== TIME TOGETHER (counts up since our anniversary date) =====
function updateTogether() {
    let distance = Math.abs(Date.now() - TOGETHER_SINCE);

    const days = Math.floor(distance / 86400000);
    const hours = Math.floor((distance % 86400000) / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}
updateTogether();
setInterval(updateTogether, 1000);

// ===== CALENDAR =====
const today = new Date();

let currentMonth = 11; // December
let currentYear = 2025;

const ANNIVERSARY_DATE = {
    year: 2025,
    month: 11, // December (0 = January, 11 = December)
    day: 22
};

const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function renderCalendar() {
    document.getElementById('calendarMonth').textContent =
        `${MONTH_NAMES[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

    const calendarDays = document.getElementById('calendarDays');
    calendarDays.innerHTML = '';

    // Previous month's remaining days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.textContent = daysInPrevMonth - i;
        calendarDays.appendChild(day);
    }

    // Current month's days
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        day.textContent = i;

        // Highlight today's date
        const isToday =
            i === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear();

        if (isToday) {
            day.classList.add('today');
        }

        // Highlight December 22, 2025 ONLY
        if (
            i === ANNIVERSARY_DATE.day &&
            currentMonth === ANNIVERSARY_DATE.month &&
            currentYear === ANNIVERSARY_DATE.year
        ) {
            day.classList.add('anniversary-day');
            day.title = 'The day we said yes 💙';
        }

        calendarDays.appendChild(day);
    }

    // Next month's remaining days
    const totalCells = firstDay + daysInMonth;

    for (let i = 1; totalCells + i - 1 < 42; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.textContent = i;
        calendarDays.appendChild(day);
    }
}

// Change calendar month
function changeMonth(delta) {
    currentMonth += delta;

    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    } else if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }

    renderCalendar();
}

// Initial calendar rendering
renderCalendar();

// ===== SCROLL REVEAL =====
function revealOnScroll() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 150) {
            el.classList.add('active');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== LIGHTBOXES 1–6 =====
function openLightbox(n, element) {
    const lightbox = document.getElementById('lightbox' + n);
    const content = document.getElementById('lightboxContent' + n);
    const placeholder = element.querySelector('.gallery-placeholder');

    content.innerHTML = `<div style="font-size: 8rem; width: 400px; height: 400px; border-radius: 20px; display: flex; align-items: center; justify-content: center;">${placeholder.textContent}</div>`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox(n) {
    document.getElementById('lightbox' + n).classList.remove('active');
    document.body.style.overflow = '';
}

// The HTML calls these names, so keep them
function openLightbox1(el) { openLightbox(1, el); }
function openLightbox2(el) { openLightbox(2, el); }
function openLightbox3(el) { openLightbox(3, el); }
function openLightbox4(el) { openLightbox(4, el); }
function openLightbox5(el) { openLightbox(5, el); }
function openLightbox6(el) { openLightbox(6, el); }
function closeLightbox1() { closeLightbox(1); }
function closeLightbox2() { closeLightbox(2); }
function closeLightbox3() { closeLightbox(3); }
function closeLightbox4() { closeLightbox(4); }
function closeLightbox5() { closeLightbox(5); }
function closeLightbox6() { closeLightbox(6); }

// ===== FIRST DATE PHOTO ALBUM =====
const dateAlbumPhotos = window.dateAlbumPhotos && typeof window.dateAlbumPhotos === 'object'
    ? window.dateAlbumPhotos
    : {};

let dateAlbumOpener = null;
let dateAlbumMediaOpener = null;

function openDateAlbum(albumId, title) {
    const album = document.getElementById('dateAlbum');
    const grid = document.getElementById('dateAlbumGrid');
    if (!album || !grid) return;

    const photos = Array.isArray(dateAlbumPhotos[albumId]) ? dateAlbumPhotos[albumId] : [];
    document.getElementById('dateAlbumTitle').textContent = title;
    document.querySelector('.date-album-caption').textContent = `Photos and memories from ${title}.`;
    grid.replaceChildren();

    if (!photos.length) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = `No photos yet. Add photos to image/${albumId} and regenerate the album list.`;
        grid.appendChild(emptyMessage);
    } else {
        photos.forEach((photo, index) => {
            const figure = document.createElement('figure');
            figure.className = 'date-album-photo';

            let media;
            if (photo.type === 'video') {
                media = document.createElement('video');
                media.preload = 'metadata';
                media.playsInline = true;
                media.setAttribute('aria-label', `Video memory ${index + 1}`);
            } else {
                media = document.createElement('img');
                media.alt = `Memory ${index + 1}`;
                media.loading = 'lazy';
            }
            media.src = photo.src;
            media.tabIndex = 0;
            media.setAttribute('role', 'button');
            media.setAttribute('aria-label', `View ${photo.type === 'video' ? 'video' : 'photo'} memory ${index + 1} enlarged`);
            media.addEventListener('click', () => openDateAlbumMedia(photo, media));
            media.addEventListener('keydown', event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openDateAlbumMedia(photo, media);
                }
            });

            const caption = document.createElement('figcaption');
            caption.textContent = `photo ${index + 1}`;

            figure.append(media, caption);
            grid.appendChild(figure);
        });
    }

    dateAlbumOpener = document.activeElement;
    album.classList.add('active');
    document.body.style.overflow = 'hidden';
    album.querySelector('.date-album-close').focus();
}

function openDateAlbumMedia(photo, opener) {
    const viewer = document.getElementById('dateAlbumViewer');
    const content = document.getElementById('dateAlbumViewerContent');
    if (!viewer || !content) return;

    content.replaceChildren();
    const media = document.createElement(photo.type === 'video' ? 'video' : 'img');
    media.src = photo.src;
    if (photo.type === 'video') {
        media.controls = true;
        media.preload = 'metadata';
        media.playsInline = true;
        media.setAttribute('aria-label', 'Expanded video memory');
    } else {
        media.alt = opener.alt;
    }
    content.appendChild(media);
    dateAlbumMediaOpener = opener;
    viewer.classList.add('active');
    viewer.setAttribute('aria-hidden', 'false');
    viewer.querySelector('.date-album-viewer-close').focus();
}

function closeDateAlbumMedia() {
    const viewer = document.getElementById('dateAlbumViewer');
    const content = document.getElementById('dateAlbumViewerContent');
    if (!viewer || !viewer.classList.contains('active')) return false;

    viewer.classList.remove('active');
    viewer.setAttribute('aria-hidden', 'true');
    content.replaceChildren();
    if (dateAlbumMediaOpener && typeof dateAlbumMediaOpener.focus === 'function') {
        dateAlbumMediaOpener.focus();
    }
    dateAlbumMediaOpener = null;
    return true;
}

document.getElementById('dateAlbumViewer').addEventListener('click', event => {
    event.stopPropagation();
    if (event.target === event.currentTarget || event.target.closest('.date-album-viewer-close')) {
        closeDateAlbumMedia();
    }
});

document.querySelectorAll('.date-album-button').forEach(button => {
    button.addEventListener('click', () => {
        const title = button.closest('.date-card').querySelector('.date-title').textContent;
        openDateAlbum(button.dataset.album, title);
    });
});

function closeDateAlbum() {
    const album = document.getElementById('dateAlbum');
    if (!album) return;
    closeDateAlbumMedia();
    album.classList.remove('active');
    document.body.style.overflow = '';
    if (dateAlbumOpener && typeof dateAlbumOpener.focus === 'function') {
        dateAlbumOpener.focus();
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        for (let n = 1; n <= 6; n++) closeLightbox(n);
        if (!closeDateAlbumMedia()) closeDateAlbum();
    }
});

// ===== SPECIAL DATES (live "in X days") =====
(function setupDates() {
    const ordinal = n => {
        const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
        return n + (s[(v - 20) % 10] || s[v] || s[0]);
    };
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    document.querySelectorAll('.date-card[data-month]').forEach(card => {
        const month = parseInt(card.dataset.month, 10) - 1;
        const day = parseInt(card.dataset.day, 10);
        const startYear = card.dataset.year ? parseInt(card.dataset.year, 10) : null;
        const out = card.querySelector('.date-countdown');
        if (!out) return;

        let next = new Date(todayStart.getFullYear(), month, day);
        if (next < todayStart) next = new Date(todayStart.getFullYear() + 1, month, day);
        const diff = Math.round((next - todayStart) / 86400000);

        let when;
        if (diff === 0) when = 'Today! 🎉';
        else if (diff === 1) when = 'Tomorrow!';
        else when = `in ${diff} days`;

        const years = startYear ? next.getFullYear() - startYear : 0;
        out.textContent = years > 0 ? `${ordinal(years)} year · ${when}` : when;
    });
})();

// ===== LETTER (open / close) =====
(function setupLetter() {
    const wrap = document.getElementById('letterWrap');
    const btn = document.getElementById('letterToggle');
    const label = document.getElementById('letterToggleText');
    if (!wrap || !btn) return;
    btn.addEventListener('click', () => {
        const open = wrap.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        label.textContent = open ? 'Close the letter' : 'Open the letter';
    });
})();

// ===== BUCKET LIST PROGRESS =====
(function setupBucket() {
    const items = document.querySelectorAll('.bucket-item');
    const count = document.getElementById('bucketCount');
    const fill = document.getElementById('bucketFill');
    if (!items.length || !count || !fill) return;
    const done = document.querySelectorAll('.bucket-item.done').length;
    count.textContent = done === 0
        ? `0 of ${items.length} done. We're just getting started 💙`
        : `${done} of ${items.length} done`;
    setTimeout(() => { fill.style.width = (done / items.length * 100) + '%'; }, 400);
})();

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
