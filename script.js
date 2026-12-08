// ==========================================================================
// Elyvra — The Divine Gift | Interactive Scripts
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Product Category Filter (products.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedCategory = btn.getAttribute('data-category');
        productCards.forEach((card) => {
          const cardCategory = card.getAttribute('data-category');
          if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 3. Pre-fill Inquiry Form from URL Query Parameter (contact.html?item=...)
  const messageField = document.getElementById('message');
  if (messageField) {
    const params = new URLSearchParams(window.location.search);
    const requestedItem = params.get('item');
    if (requestedItem) {
      messageField.value = `Hello Elyvra team! I would like to inquire about "${requestedItem}". Please share availability, natural ingredient details, and delivery options.`;
    }
  }

  // 4. Contact & Inquiry Form Validation + Confirmation (contact.html)
  const inquiryForm = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');

  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const category = document.getElementById('category').value;
      const message = document.getElementById('message').value.trim();

      if (!fullName || !phone || !message) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill in your name, phone number, and inquiry message before submitting.';
        return;
      }

      formStatus.className = 'form-status success';
      formStatus.textContent = `Thank you, ${fullName}! Your ${category} inquiry has been received. Elyvra — The Divine Gift (Vadodara) will contact you shortly on ${phone}.`;
      inquiryForm.reset();
    });
  }

  // 5. FAQ Accordion (contact.html)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        item.classList.toggle('open');
        const symbol = questionBtn.querySelector('.faq-symbol');
        if (symbol) {
          symbol.textContent = item.classList.contains('open') ? '−' : '+';
        }
      });
    }
  });
});
