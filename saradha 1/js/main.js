document.addEventListener('DOMContentLoaded', () => {
  // Language dropdown toggle
  const langSelector = document.querySelector('.lang-selector');
  const langBtn = document.querySelector('.lang-btn');

  if (langBtn && langSelector) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langSelector.classList.toggle('open');
      langBtn.setAttribute(
        'aria-expanded',
        langSelector.classList.contains('open')
      );
    });

    document.addEventListener('click', () => {
      langSelector.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });

    document.querySelectorAll('.lang-dropdown li').forEach((item) => {
      item.addEventListener('click', () => {
        const text = item.textContent.trim();
        langBtn.innerHTML = `<i class="fas fa-globe"></i> ${text} <i class="fas fa-chevron-down"></i>`;
        langSelector.classList.remove('open');
      });
    });
  }

  // Back to top button
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Hero slider dots
  const dots = document.querySelectorAll('.hero-dots .dot');
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      dots.forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  // Wishlist toggle on product cards
  document.querySelectorAll('.btn-wishlist').forEach((btn) => {
    btn.addEventListener('click', () => {
      const icon = btn.querySelector('i');
      icon.classList.toggle('far');
      icon.classList.toggle('fas');
      btn.style.color = icon.classList.contains('fas') ? '#9A0045' : '';
      btn.style.borderColor = icon.classList.contains('fas') ? '#9A0045' : '';
    });
  });

  // Add to cart feedback
  document.querySelectorAll('.btn-add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const original = btn.textContent;
      btn.textContent = 'Added!';
      btn.style.background = '#2E7D32';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
      }, 1500);
    });
  });
});
