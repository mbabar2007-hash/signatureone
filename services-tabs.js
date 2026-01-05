document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".tab-button");
    const categories = document.querySelectorAll(".service-category");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const tabId = button.getAttribute("data-tab");

            // Remove active state
            buttons.forEach(btn => btn.classList.remove("active"));
            categories.forEach(cat => cat.classList.remove("active"));

            // Activate selected
            button.classList.add("active");
            document.getElementById(tabId).classList.add("active");
        });
    });
});


const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.querySelector('.nav-overlay');
const body = document.body;

function closeMenu() {
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  overlay.classList.remove('active');
  body.classList.remove('menu-open');
}

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  overlay.classList.toggle('active');
  body.classList.toggle('menu-open');
});

overlay.addEventListener('click', closeMenu);

document
  .querySelectorAll('.mobile-nav-links a, .mobile-cta')
  .forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenu();
});
