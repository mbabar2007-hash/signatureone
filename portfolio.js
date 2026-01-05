        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectSections = document.querySelectorAll('.featured-projects');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Show/hide projects
                projectSections.forEach(section => {
                    if (filter === 'all') {
                        section.classList.add('active');
                    } else {
                        if (section.getAttribute('data-category') === filter) {
                            section.classList.add('active');
                        } else {
                            section.classList.remove('active');
                        }
                    }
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
