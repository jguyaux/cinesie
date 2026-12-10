// menu-loader.js - Charge le menu dynamiquement

// Pages services (menu, footer)
const SERVICES = [
    { lien: 'aftermovie-evenement.html', titre: 'Aftermovie et événements' },
    { lien: 'capsules-reseaux-sociaux.html', titre: 'Capsules réseaux sociaux' },
    { lien: 'video-presentation.html', titre: 'Vidéo de présentation' },
    { lien: 'interview-temoignage.html', titre: 'Interview et témoignage' },
    { lien: 'clip-live-session.html', titre: 'Clip et live session' },
    { lien: 'documentaire.html', titre: 'Réalisation documentaire' },
];
function chargerMenu() {
    const header = document.querySelector('header');
    if (!header) return;
    
    // Trouver la page actuelle pour la classe active
    const pageActuelle = window.location.pathname.split('/').pop() || 'index.html';
    const pagesServices = ['services.html', ...SERVICES.map(s => s.lien)];
    const estService = pagesServices.includes(pageActuelle);
    
    const menuHTML = `
        <nav>
            <div class="menu-toggle" id="menu-toggle">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
            <ul class="menu" id="menu">
                <li><a href="index.html" ${pageActuelle === 'index.html' ? 'class="active"' : ''}>Accueil</a></li>
                <li><a href="about.html" ${pageActuelle === 'about.html' ? 'class="active"' : ''}>À propos</a></li>
                <li><a href="services.html" ${estService ? 'class="active"' : ''}>Services</a></li>
                <li><a href="projets.html" ${pageActuelle === 'projets.html' ? 'class="active"' : ''}>Projets</a></li>
                <!-- ATELIERS MASQUÉS (à réactiver) : <li><a href="ateliers.html">Ateliers</a></li> -->
                <li><a href="contact.html" ${pageActuelle === 'contact.html' ? 'class="active"' : ''}>Contact</a></li>
            </ul>
        </nav>
        <div class="header-social">
            <a href="https://instagram.com/cinesie.prod" target="_blank" rel="noopener" class="social-icon social-icon-line" aria-label="Cinésie sur Instagram">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#333" stroke-width="1.5" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.3" cy="6.7" r="0.6" fill="#333" stroke="none"/>
                </svg>
            </a>
        </div>
    `;
    
    // Ajouter le menu et l'icône Instagram après le logo
    const logo = header.querySelector('a[href="index.html"]');
    if (logo) {
        logo.insertAdjacentHTML('afterend', menuHTML);
    }
    
    // Initialiser la fonctionnalité du menu hamburger
    initialiserMenuHamburger();
}

// Fonction pour gérer le menu hamburger
function initialiserMenuHamburger() {
    const menuToggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    
    if (menuToggle && menu) {
        menuToggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Fermer le menu quand on clique sur un lien
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
}

function chargerFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const annee = new Date().getFullYear();
    footer.innerHTML = `
        <div class="footer-content">
            <div class="footer-logo">
                <img src="images/logo.svg" alt="Cinésie Production" class="logo">
            </div>
            <div class="footer-info">
                <p>Emma Landet-Lacoste, Jonas Guyaux</p>
                <p>Basés à Bruxelles · Belgique et France</p>
                <p><a href="mailto:cinesieprod@gmail.com" style="color:inherit;text-decoration:none;">cinesieprod@gmail.com</a></p>
                <p>
                    <a href="https://instagram.com/cinesie.prod" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;">
                        <i class="fab fa-instagram"></i> @cinesie.prod
                    </a>
                </p>
                <p>&copy; ${annee} Cinésie Production — Tous droits réservés.</p>
            </div>
        </div>
    `;
}

// Charger le menu et le footer quand la page est prête
document.addEventListener('DOMContentLoaded', () => {
    chargerMenu();
    chargerFooter();
});