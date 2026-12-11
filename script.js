(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const button = form.querySelector('button[type="submit"]');
      const data = new FormData(form);
      const project = String(data.get('project') || '').trim();
      const message = String(data.get('message') || '').trim();
      const payload = {
        name: String(data.get('name') || '').trim(),
        customerName: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim(),
        project,
        requestType: project,
        message,
        details: message,
        source: 'Website'
      };

      if (button) button.disabled = true;
      if (status) status.textContent = 'Sending your enquiry…';

      try {
        const response = await fetch('https://agent-cucumber-joining.ngrok-free.dev/webhook/client-lead-intake', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error('The enquiry could not be submitted (HTTP ' + response.status + ').');
        }

        if (status) status.textContent = 'Thank you! Your enquiry has been received. I will get back to you soon.';
        form.reset();
      } catch (error) {
        console.error('Contact form submission failed:', error);
        if (status) status.textContent = 'Sorry, your enquiry could not be sent right now. Please contact me directly on WhatsApp or email.';
      } finally {
        if (button) button.disabled = false;
      }
    });
  }
})();
