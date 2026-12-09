document.addEventListener('DOMContentLoaded', function () {
    chargerProjetsParCategorie();
});

function chargerProjetsParCategorie() {
    const container = document.querySelector('.projects-grid-home');
    if (!container) return;

    const projets = [
        // Associations & ONG
        { titre: 'Solidarité Femmes', description: 'Capsules et aftermovie', image: 'images/fnsf3.webp', hoverImage: 'images/fnsf1.jpg', lien: 'fnsf.html', categorie: 'associations' },
        { titre: 'CIRÉ ASBL', description: 'La machine à expulser', image: 'images/cire2.webp', hoverImage: 'images/cire1.webp', lien: 'cire-asbl.html', categorie: 'associations' },
        { titre: 'ONG Equipop', description: 'Capsules réseaux sociaux', image: 'images/EQUIPOP1.webp', hoverImage: 'images/EQUIPOP2.webp', lien: 'ong-equipop.html', categorie: 'associations' },
        { titre: 'Loco ASBL', description: 'Vidéo promotionnelle', image: 'images/loco7.webp', hoverImage: 'images/loco12.webp', lien: 'loco-asbl.html', categorie: 'associations' },
        { titre: "Rendre Visible l'Invisible", description: 'Aftermovie 2025', image: 'images/rvi6.webp', hoverImage: 'images/rvi7.webp', lien: 'rvi2025.html', categorie: 'associations' },
        { titre: 'Nos Oignons ASBL', description: 'Vidéo de présentation', image: 'images/nosoignons21.jpg', hoverImage: 'images/nosoignons9.webp', lien: 'nosoignons.html', categorie: 'associations' },
        { titre: 'Mentor-Escale', description: 'Vidéo de présentation', image: 'images/mentorescale5.jpg', hoverImage: 'images/mentorescale2.jpg', lien: 'mentor-escale.html', categorie: 'associations' },
        { titre: 'ATD Quart Monde', description: 'Interview témoignage', image: 'images/atd8.webp', hoverImage: 'images/atd2.webp', lien: 'atdquartmonde.html', categorie: 'associations' },
        { titre: 'La Trace ASBL', description: 'Vidéo de présentation', image: 'images/projet3.jpg', hoverImage: 'images/projet3-image4.webp', lien: 'la-trace-asbl.html', categorie: 'associations' },
        { titre: 'Alliance Féministe Francophone', description: 'Capsule réseaux sociaux', image: 'images/equipopa.jpg', hoverImage: 'images/equipopb.webp', lien: 'equipop.html', categorie: 'associations' },
        { titre: "Rendre Visible l'Invisible", description: 'Aftermovie 2024', image: 'images/projet2.webp', hoverImage: 'images/projet2-image2.webp', lien: 'rendre-visible-linvisible-1.html', categorie: 'associations' },
        { titre: 'Fédération des Services Sociaux', description: 'Capsules réseaux sociaux', image: 'images/fdss2.webp', hoverImage: 'images/fdss3.webp', lien: 'fdss.html', categorie: 'associations' },
        { titre: 'Echos Communication', description: 'Capsules tutorielles', image: 'images/echos1.jpg', hoverImage: 'images/echos2.webp', lien: 'huitquestionscap.html', categorie: 'associations' },
        { titre: 'Domaine de Wespin', description: 'Crowdfunding', image: 'images/projet4.webp', hoverImage: 'images/projet4-image1.webp', lien: 'domaine-de-wespin.html', categorie: 'associations' },
        // Artistique
        { titre: 'Terrain Vague', description: 'Live session 2', image: 'images/terrainvague8.webp', hoverImage: 'images/terrainvague5.jpg', lien: 'terrainvaguels2.html', categorie: 'artistique' },
        { titre: 'Adiatta et Princesse Eka', description: 'Clip musical', image: 'images/adeka14.webp', hoverImage: 'images/adeka24.webp', lien: 'adiattaprincesseeka.html', categorie: 'artistique' },
        { titre: "Mirage, un jour de fête", description: 'Aftermovie', image: 'images/projet9.webp', hoverImage: 'images/Mirage 01.webp', lien: 'mirage-un-jour-de-fete.html', categorie: 'artistique' },
        { titre: 'Kill me', description: 'Clip musical', image: 'images/killme12.jpg', hoverImage: 'images/killme4.jpg', lien: 'kill-me.html', categorie: 'artistique' },
        { titre: 'Terrain Vague', description: 'Live session 1', image: 'images/projet1.webp', hoverImage: 'images/projet1-hover.jpg', lien: 'terrain-vague-1.html', categorie: 'artistique' },
        { titre: 'Souffle de couleurs', description: "Portrait d'artiste", image: 'images/projet8-image1.webp', hoverImage: 'images/projet8-image6.webp', lien: 'souffle-de-couleurs.html', categorie: 'artistique' },
        // Documentaire
        { titre: "En soi vers l'autre", description: 'Documentaire', image: 'images/projet6.jpg', hoverImage: 'images/Dyptik 02.webp', lien: 'en-soi-vers-lautre.html', categorie: 'documentaire' },
        { titre: 'Équilibre', description: 'Documentaire', image: 'images/projet5.webp', hoverImage: 'images/projet5-image8.webp', lien: 'equilibre.html', categorie: 'documentaire' },
        { titre: 'Libre', description: 'Documentaire', image: 'images/Libre-image4.webp', hoverImage: 'images/Libre-image1.webp', lien: 'libre.html', categorie: 'documentaire' },
        { titre: 'Le ridicule ne tue pas...', description: 'Documentaire', image: 'images/Bubble 01.webp', hoverImage: 'images/Bubble 03.webp', lien: 'leridiculenetuepas.html', categorie: 'documentaire' },
        { titre: 'La vie au bout de chez soi', description: 'Documentaire', image: 'images/projet7.webp', hoverImage: 'images/projet7-image2.webp', lien: 'la-vie-au-bout-de-chez-soi.html', categorie: 'documentaire' },
    ];

    const categories = [
        { id: 'associations', label: 'Associations & ONG', service: 'services.html' },
        { id: 'artistique', label: 'Artistique', service: 'clip-live-session.html' },
        { id: 'documentaire', label: 'Documentaire', service: 'documentaire.html' },
    ];

    categories.forEach(function (cat) {
        const items = projets.filter(p => p.categorie === cat.id);

        const cardsHtml = items.map(projet => `
            <div class="project-card">
                <a href="${projet.lien}" class="project-link">
                    <div class="project-image">
                        <img src="${projet.image}" alt="${projet.titre}" class="default-image">
                        <img src="${projet.hoverImage}" alt="${projet.titre}" class="hover-image">
                        <div class="project-title">${projet.titre}</div>
                    </div>
                    <div class="project-info">
                        <p>${projet.description}</p>
                    </div>
                </a>
            </div>
        `).join('');

        container.insertAdjacentHTML('beforeend', `
            <div class="projet-carousel">
                <div class="carousel-header">
                    <h3 class="carousel-label"><a href="${cat.service}">${cat.label}</a></h3>
                    <div class="carousel-nav-btns">
                        <button class="carousel-prev" aria-label="Précédent">
                            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <line x1="30" y1="20" x2="10" y2="20" stroke="#333" stroke-width="1.5"/>
                                <polyline points="18,12 10,20 18,28" fill="none" stroke="#333" stroke-width="1.5"/>
                            </svg>
                        </button>
                        <button class="carousel-next" aria-label="Suivant">
                            <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <line x1="10" y1="20" x2="30" y2="20" stroke="#333" stroke-width="1.5"/>
                                <polyline points="22,12 30,20 22,28" fill="none" stroke="#333" stroke-width="1.5"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="carousel-track">${cardsHtml}</div>
            </div>
        `);

        // Brancher les flèches sur le carousel qui vient d'être injecté
        const carousel = container.lastElementChild;
        const track = carousel.querySelector('.carousel-track');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        const cardWidth = () => track.querySelector('.project-card').offsetWidth + 2.5;

        prevBtn.addEventListener('click', () => track.scrollBy({ left: -cardWidth(), behavior: 'smooth' }));
        nextBtn.addEventListener('click', () => track.scrollBy({ left: cardWidth(), behavior: 'smooth' }));
    });
}
