// Mise à jour automatique de l'année dans le pied de page
document.getElementById('year').textContent = new Date().getFullYear();

// Menu responsive mobile
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Ferme le menu après un clic sur un lien mobile
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Validation simple du formulaire de contact
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

if (contactForm && feedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      feedback.style.color = '#b91c1c';
      feedback.textContent = 'Veuillez remplir tous les champs avant d’envoyer.';
      return;
    }

    feedback.style.color = '#047857';
    feedback.textContent = `Merci ${name}, votre message a bien été pris en compte (simulation front-end).`;
    contactForm.reset();
  });
}
