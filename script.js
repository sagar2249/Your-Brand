/* ─────────────────────────────────────────
   YourBrand Technologies — script.js
   ───────────────────────────────────────── */

/* ─── FAQ ACCORDION ─── */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  // Close all open items first
  document.querySelectorAll('.faq-question.open').forEach(function (openBtn) {
    openBtn.classList.remove('open');
    openBtn.nextElementSibling.classList.remove('open');
  });

  // Open the clicked item if it was closed
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

/* ─── SCROLL REVEAL ANIMATION ─── */
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach(function (el) {
  revealObserver.observe(el);
});

/* ─── NAVBAR SCROLL SHADOW ─── */
window.addEventListener('scroll', function () {
  const nav = document.querySelector('nav');
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 2px 20px rgba(11,17,32,0.08)';
  } else {
    nav.style.boxShadow = 'none';
  }
});

/* ─── SMOOTH ACTIVE NAV LINK HIGHLIGHT ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
  let currentSection = '';
  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(function (link) {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + currentSection) {
      link.style.color = 'var(--navy)';
      link.style.fontWeight = '600';
    } else {
      link.style.fontWeight = '500';
    }
  });
});

/* ─── CONTACT FORM SUBMIT (placeholder handler) ─── */
const formSubmitBtn = document.querySelector('.form-submit');
if (formSubmitBtn) {
  formSubmitBtn.addEventListener('click', function () {
    const name    = document.querySelector('input[type="text"]').value.trim();
    const email   = document.querySelector('input[type="email"]').value.trim();
    const service = document.querySelector('select').value;

    if (!name || !email || !service) {
      alert('Please fill in your name, email, and select a service before submitting.');
      return;
    }

    formSubmitBtn.textContent = '✓ Enquiry Sent!';
    formSubmitBtn.style.background = '#16a34a';
    formSubmitBtn.disabled = true;

    setTimeout(function () {
      formSubmitBtn.innerHTML =
        'Send My Enquiry <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
      formSubmitBtn.style.background = '';
      formSubmitBtn.disabled = false;
    }, 3000);
  });
}
