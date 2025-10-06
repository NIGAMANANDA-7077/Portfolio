/*=============== HOME SPLIT TEXT ANIMATION ===============*/
// Split the text of the professions into individual characters for animation
const text1 = new SplitType('.home__profession-1', { types: 'chars' });
const text2 = new SplitType('.home__profession-2', { types: 'chars' });

// Function to animate professions one after another
function animateProfessions() {
  anime.timeline({ loop: true })
    // Show first profession
    .add({
      targets: '.home__profession-1',
      opacity: [0, 1],
      translateY: ['100%', '0%'],
      easing: 'easeOutCubic',
      duration: 900
    })
    // Keep first profession visible
    .add({
      targets: '.home__profession-1',
      opacity: 1,
      duration: 2000
    })
    // Hide first profession
    .add({
      targets: '.home__profession-1',
      opacity: [1, 0],
      translateY: ['0%', '-100%'],
      easing: 'easeInCubic',
      duration: 900
    })
    // Show second profession
    .add({
      targets: '.home__profession-2',
      opacity: [0, 1],
      translateY: ['100%', '0%'],
      easing: 'easeOutCubic',
      duration: 900
    })
    // Keep second profession visible
    .add({
      targets: '.home__profession-2',
      opacity: 1,
      duration: 2000
    })
    // Hide second profession
    .add({
      targets: '.home__profession-2',
      opacity: [1, 0],
      translateY: ['0%', '-100%'],
      easing: 'easeInCubic',
      duration: 900
    });
}
// Start the animation loop
animateProfessions();


/*=============== SWIPER PROJECTS ===============*/
// Initialize Swiper slider for project section
const swiper = new Swiper(".projects__swiper", {
  loop: true,
  spaceBetween: 30,
  grabCursor: true,
  slidesPerView: 'auto',

  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },

  autoplay: {
    delay: 3000, // Change slide every 3 seconds
    disableOnInteraction: false
  },

  speed: 1000 // Transition speed in milliseconds
});


/*=============== WORK TABS ===============*/
// Tab system to display different work sections
const tabs = document.querySelectorAll('[data-target]');
const tabContents = document.querySelectorAll('[data-content]');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const targetSelector = tab.dataset.target;
    const targetContent = document.querySelector(targetSelector);

    // Remove active classes from all tabs and contents
    tabContents.forEach(content => content.classList.remove('work-active'));
    tabs.forEach(t => t.classList.remove('work-active'));

    // Add active class to clicked tab and its content
    tab.classList.add('work-active');
    targetContent.classList.add('work-active');
  });
});


/*=============== CONTACT EMAIL COPY ===============*/
const copyBtn = document.getElementById('contact-btn');
const copyEmail = document.getElementById('contact-email').textContent;

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(copyEmail).then(() => {
    // Show confirmation message
    copyBtn.innerHTML = 'Email copied <i class="ri-check-line"></i>';

    // Restore original button text after 2 seconds
    setTimeout(() => {
      copyBtn.innerHTML = 'Copy email <i class="ri-file-copy-line"></i>';
    }, 2000);
  });
});


/*=============== CURRENT YEAR UPDATE ===============*/
const yearSpan = document.getElementById('footer-year');
const currentYear = new Date().getFullYear();
yearSpan.textContent = currentYear;


/*=============== SCROLL ACTIVE LINK HIGHLIGHT ===============*/
const sections = document.querySelectorAll('section [id]');

const scrollActive = () => {
  const scrollY = window.scrollY; // Get current scroll position

  sections.forEach(section => {
    const id = section.id; // Section ID
    const top = section.offsetTop - 50; // Top position of section minus offset
    const height = section.offsetHeight; // Height of section

    const link = document.querySelector('.nav__menu_a[href*=' + id + ']'); // Link for section
    if (!link) return;

    // Add or remove "active-link" class based on scroll position
    link.classList.toggle('active-link', scrollY > top && scrollY <= top + height);
  });
};

// Run scrollActive function when scrolling
window.addEventListener('scroll', scrollActive);
