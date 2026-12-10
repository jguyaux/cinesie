/*
 * yt-facade.js — façade légère pour les vidéos YouTube.
 *
 * Au chargement, la page n'affiche qu'une vignette et un bouton « play » :
 * aucun lecteur YouTube n'est chargé. Le lecteur (youtube-nocookie.com)
 * n'est créé qu'au clic sur le bouton.
 *
 * Balisage attendu :
 * <div class="yt-facade" data-yt-id="ID" data-yt-start="75" data-yt-title="Titre">
 *   <img src="https://i.ytimg.com/vi/ID/hqdefault.jpg" alt="" ...>
 *   <button type="button" class="yt-facade-play" aria-label="Lire la vidéo : Titre"></button>
 * </div>
 * Ajouter data-yt-short sur les vidéos verticales (Shorts).
 */
(function () {
    'use strict';

    function play(facade) {
        var id = facade.getAttribute('data-yt-id');
        if (!id) return;
        var start = parseInt(facade.getAttribute('data-yt-start'), 10);
        var title = facade.getAttribute('data-yt-title') || '';

        var src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
            '?autoplay=1&rel=0&playsinline=1' + (start > 0 ? '&start=' + start : '');

        var iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.title = 'Vidéo : ' + title;
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.className = 'yt-facade-iframe';
        facade.parentNode.replaceChild(iframe, facade);
        iframe.focus();
    }

    // Vignette haute définition pour les vidéos horizontales (repli sur hqdefault)
    function upgradeThumb(facade) {
        if (facade.hasAttribute('data-yt-short')) return;
        var img = facade.querySelector('img');
        var id = facade.getAttribute('data-yt-id');
        if (!img || !id) return;
        var hd = new Image();
        hd.onload = function () {
            if (hd.naturalWidth > 200) img.src = hd.src; // YouTube renvoie 120 px si absente
        };
        hd.src = 'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg';
    }

    function init() {
        document.querySelectorAll('.yt-facade').forEach(function (facade) {
            var button = facade.querySelector('.yt-facade-play');
            if (!button) return;
            button.addEventListener('click', function () { play(facade); });
            // Toute la vignette est cliquable (le bouton reste la cible clavier)
            facade.addEventListener('click', function (e) {
                if (e.target !== button) play(facade);
            });
            if ('IntersectionObserver' in window) {
                var io = new IntersectionObserver(function (entries) {
                    if (entries[0].isIntersecting) { io.disconnect(); upgradeThumb(facade); }
                }, { rootMargin: '200px' });
                io.observe(facade);
            } else {
                upgradeThumb(facade);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
