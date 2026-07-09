// Hero slider
const slides = Array.from(document.querySelectorAll('.slide'));
const dotsContainer = document.querySelector('.slider-dots');
const prevButton = document.querySelector('.slider-control.prev');
const nextButton = document.querySelector('.slider-control.next');
let currentSlide = 0;
let autoRotate;

function renderDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.setAttribute('type', 'button');
    dot.setAttribute('aria-label', `الشريحة ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function updateSlider() {
  slides.forEach((slide, index) => {
    slide.classList.toggle('is-active', index === currentSlide);
  });

  const dots = Array.from(dotsContainer.children);
  dots.forEach((dot, index) => {
    dot.classList.toggle('is-active', index === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  updateSlider();
}

function startAutoRotate() {
  clearInterval(autoRotate);
  autoRotate = setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
  }, 5000);
}

if (slides.length) {
  renderDots();
  updateSlider();
  startAutoRotate();

  prevButton?.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
    startAutoRotate();
  });

  nextButton?.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
    startAutoRotate();
  });
}

// Sticky header state
const mainHeader = document.querySelector('.main-header');
window.addEventListener('scroll', () => {
  mainHeader?.classList.toggle('is-scrolled', window.scrollY > 20);
  document.querySelector('.scroll-top')?.classList.toggle('is-visible', window.scrollY > 600);
});

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Scroll to top
const scrollTopButton = document.querySelector('.scroll-top');
scrollTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Loader fade
// Loader Fade Out
window.addEventListener("load", () => {

    const loader = document.querySelector(".page-loader");

    setTimeout(() => {

        loader.classList.add("is-hidden");

    }, 1200);

});

// Newsletter form feedback
const newsletterForm = document.querySelector('.newsletter-form');
newsletterForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailField = newsletterForm.querySelector('input[type="email"]');
  if (emailField.value.trim()) {
    emailField.value = '';
    alert('تم الاشتراك بنجاح!');
  }
});


  const scriptURL = "https://script.google.com/macros/s/AKfycbwVbAJM8GonZCjapCejy6Ofq6eGAcqPVeQ0fETGyepjpZzevSRa0H9Qk-TdIw-4CkaidQ/exec";
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");


  const toast = document.getElementById("toast");
  function showToast(message, type) {

    toast.textContent = message;

    toast.className = `toast show ${type}`;

    setTimeout(() => {

        toast.className = "toast";

    }, 3000);

}
if (contactForm) {

    contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
    <i class="fa-solid fa-spinner fa-spin"></i>
    جاري الإرسال...
`;

    const formData = {

        name: contactForm.name.value,
        email: contactForm.email.value,
        phone: contactForm.phone.value,
        subject: contactForm.subject.value,
        message: contactForm.message.value

    };

    try{

        const response = await fetch(scriptURL,{

            method:"POST",

            body:JSON.stringify(formData)

        });

        const result = await response.json();

        if(result.result === "success"){

            contactForm.reset();

            submitBtn.disabled = false;

            submitBtn.innerHTML = "إرسال الرسالة";

           showToast("✅ تم إرسال رسالتك بنجاح.", "success");

        }

    }catch(error){

        submitBtn.disabled = false;

        submitBtn.innerHTML = "إرسال الرسالة";

         showToast("❌ حدث خطأ أثناء إرسال الرسالة.", "error");

        console.error(error);

    }

});
}