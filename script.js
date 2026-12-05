const languageBtn = document.getElementById('languageBtn');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const siteHeader = document.getElementById('siteHeader');
const heroArt = document.getElementById('heroArt');
const sosDemoBtn = document.getElementById('sosDemoBtn');
const poleSosTrigger = document.getElementById('poleSosTrigger');
const liveChipText = document.getElementById('liveChipText');
const gpsChipText = document.getElementById('gpsChipText');
const alertChipText = document.getElementById('alertChipText');

let currentLanguage = 'ar';
let sosActive = false;
let sosTimeout = null;

function updateSimulationChips() {
  const isArabic = currentLanguage === 'ar';
  if (sosActive) {
    liveChipText.textContent = isArabic ? 'طوارئ نشطة — جاري التنبيه' : 'EMERGENCY ACTIVE — ALERTING';
    gpsChipText.textContent = isArabic ? '30.0444° N, 31.2357° E' : '30.0444° N, 31.2357° E';
    alertChipText.textContent = isArabic ? 'تم إرسال البلاغ عبر GSM' : 'SMS ALERT DISPATCHED';
  } else {
    liveChipText.textContent = isArabic ? liveChipText.dataset.ar : liveChipText.dataset.en;
    gpsChipText.textContent = isArabic ? gpsChipText.dataset.ar : gpsChipText.dataset.en;
    alertChipText.textContent = isArabic ? alertChipText.dataset.ar : alertChipText.dataset.en;
  }
}

function setLanguage(language) {
  currentLanguage = language;
  const isArabic = language === 'ar';
  document.documentElement.lang = language;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.body.classList.toggle('english', !isArabic);

  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.textContent = isArabic ? element.dataset.ar : element.dataset.en;
  });

  languageBtn.innerHTML = isArabic ? 'EN <span>↗</span>' : 'العربية <span>↗</span>';
  menuToggle.setAttribute('aria-label', isArabic ? 'فتح القائمة' : 'Open menu');
  if (poleSosTrigger) {
    poleSosTrigger.title = isArabic ? 'اضغط لمحاكاة زر الطوارئ' : 'Click to simulate SOS button';
  }
  updateSimulationChips();
}

function toggleSosSimulation() {
  if (!heroArt) return;
  sosActive = !sosActive;
  heroArt.classList.toggle('sos-active', sosActive);
  updateSimulationChips();

  if (sosTimeout) {
    clearTimeout(sosTimeout);
    sosTimeout = null;
  }

  if (sosActive) {
    sosTimeout = setTimeout(() => {
      sosActive = false;
      heroArt.classList.remove('sos-active');
      updateSimulationChips();
    }, 5500);
  }
}

languageBtn.addEventListener('click', () => {
  setLanguage(currentLanguage === 'ar' ? 'en' : 'ar');
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

if (sosDemoBtn) {
  sosDemoBtn.addEventListener('click', toggleSosSimulation);
}

if (poleSosTrigger) {
  poleSosTrigger.addEventListener('click', toggleSosSimulation);
}

window.addEventListener('scroll', () => {
  if (siteHeader) {
    siteHeader.classList.toggle('scrolled', window.scrollY > 20);
  }
}, { passive: true });

// Reveal elements on scroll
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
