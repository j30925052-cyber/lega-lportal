document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value;
      const email = document.getElementById('contactEmail').value;
      const msg = document.getElementById('contactMsg').value;
      const response = document.getElementById('contactResponse');
      if (name && email && msg) {
        response.innerHTML = '<span style="color:green;">✓ Message sent! Our team will reach out within 48 hours.</span>';
        contactForm.reset();
        setTimeout(() => response.innerHTML = '', 4000);
      } else {
        response.innerHTML = '<span style="color:red;">Please fill all fields.</span>';
      }
    });
  }
});