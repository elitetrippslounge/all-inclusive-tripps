/* ============================================================
   ALL INCLUSIVE TRIPPS — script.js
   Handles: smooth scroll, scroll animations, form submission
   ============================================================ */

// ========== SMOOTH SCROLL ==========
// All buttons and links with class "scroll-to" will smoothly scroll
// to the section they point to.
document.querySelectorAll('.scroll-to').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // Only handle internal anchor links
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const navHeight = document.querySelector('.navbar')?.offsetHeight || 70;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    }
  });
});


// ========== SCROLL FADE-IN ANIMATION ==========
// Adds the "fade-up" class to key sections so they animate in on scroll.
// To add more elements, just add the "fade-up" class to them in index.html
// or in the list below.

function addFadeTargets() {
  const selectors = [
    '.trip-card',
    '.why-list li',
    '.step',
    '.why-stat',
    '.section-header',
    '.why-text h2',
    '.why-text .why-intro',
    '.cta-banner h2',
    '.cta-banner p',
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.classList.add('fade-up');
    });
  });
}

function handleScrollAnimations() {
  const elements = document.querySelectorAll('.fade-up');
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < windowHeight - 60) {
      el.classList.add('visible');
    }
  });
}

// Initialize
addFadeTargets();
handleScrollAnimations(); // Run once on load in case elements are already visible

window.addEventListener('scroll', handleScrollAnimations, { passive: true });


// ========== NAVBAR SHADOW ON SCROLL ==========
// Adds a subtle shadow to the navbar once the user scrolls down.

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 20px rgba(92, 61, 46, 0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }
}, { passive: true });


// ========== FORM SUBMISSION ==========
// Handles Formspree AJAX submission with a success message.
// Make sure you've replaced YOUR-FORM-ID in index.html first!

const tripForm = document.getElementById('tripForm');
const formSuccess = document.getElementById('formSuccess');

if (tripForm) {
  tripForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const submitBtn = tripForm.querySelector('.form-submit-btn');
    const originalText = submitBtn.textContent;

    // Show loading state
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
      const formData = new FormData(tripForm);
      const response = await fetch(tripForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Success — show the thank you message and reset the form
        tripForm.reset();
        if (formSuccess) {
          formSuccess.classList.add('visible');
          formSuccess.textContent = '✅ Your inquiry has been submitted! We'll be in touch shortly.';

          // Scroll success message into view
          setTimeout(() => {
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 100);
        }
      } else {
        // Server error
        alert('Something went wrong. Please try again or email us directly.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }

    } catch (err) {
      // Network error
      alert('Could not submit the form. Please check your connection and try again.');
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}
