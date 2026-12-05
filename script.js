const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const headerInner = document.querySelector('.header-inner');
const mobileLayout = window.matchMedia('(max-width: 760px)');

function setMenuOpen(open) {
  navigation.hidden = mobileLayout.matches && !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function syncMenuLayout() {
  menuButton.hidden = !mobileLayout.matches;
  setMenuOpen(false);
}

headerInner.classList.add('has-menu');
syncMenuLayout();
mobileLayout.addEventListener('change', syncMenuLayout);
menuButton.addEventListener('click', () => setMenuOpen(navigation.hidden));
navigation.addEventListener('click', (event) => {
  if (mobileLayout.matches && event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!headerInner.contains(event.target) && mobileLayout.matches) setMenuOpen(false);
});

const video = document.querySelector('.video-frame video');
const videoButton = document.querySelector('.video-toggle');
const videoIcon = videoButton.querySelector('use');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateVideoControl(playing) {
  videoButton.setAttribute('aria-label', playing ? 'Pause grooming video' : 'Play grooming video');
  videoIcon.setAttribute('href', playing ? '#icon-pause' : '#icon-play');
}

function playVideo() {
  if (!video.hasAttribute('src')) video.src = video.dataset.src;
  video.muted = true;
  video.play().catch(() => updateVideoControl(!video.paused));
}

videoButton.hidden = false;
videoButton.addEventListener('click', () => {
  if (video.paused) playVideo();
  else video.pause();
});
video.addEventListener('playing', () => {
  video.hidden = false;
  updateVideoControl(true);
});
video.addEventListener('pause', () => updateVideoControl(false));
video.addEventListener('error', () => {
  video.hidden = true;
  videoButton.hidden = true;
});
reducedMotion.addEventListener('change', (event) => {
  if (event.matches) {
    video.pause();
    video.hidden = true;
  }
});

if (!reducedMotion.matches && !navigator.connection?.saveData) {
  if (document.readyState === 'complete') playVideo();
  else window.addEventListener('load', () => {
    if (!reducedMotion.matches) playVideo();
  }, { once: true });
}

const bookingForm = document.querySelector('#booking-form');
const service = document.querySelector('#grooming-service');
const pet = document.querySelector('#pet-details');
const message = document.querySelector('#booking-message');

bookingForm.hidden = false;
document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => { service.value = link.dataset.service; });
});
bookingForm.addEventListener('submit', () => {
  const request = service.value ? 'I’d like to enquire about ' + service.value.toLowerCase() + '.' : 'I’d like to enquire about a grooming appointment.';
  const petDetails = pet.value.trim();
  const details = petDetails ? '\nDog’s name or breed: ' + petDetails : '';
  message.value = 'Hi D Dog Patrol! ' + request + details + '\nCould you share availability and pricing?';
});
