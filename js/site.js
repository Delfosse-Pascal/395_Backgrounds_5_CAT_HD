// Site partage - theme, lightbox, lecteur musique persistant

// === Theme clair/sombre ===
(function() {
   const cle = 'theme-steampunk';
   const sauvegarde = localStorage.getItem(cle) || 'clair';
   document.documentElement.setAttribute('data-theme', sauvegarde);

   window.basculerTheme = function() {
      const actuel = document.documentElement.getAttribute('data-theme');
      const nouveau = actuel === 'clair' ? 'sombre' : 'clair';
      document.documentElement.setAttribute('data-theme', nouveau);
      localStorage.setItem(cle, nouveau);
      const btn = document.getElementById('btn-theme');
      if (btn) btn.textContent = nouveau === 'clair' ? 'Mode sombre' : 'Mode clair';
   };

   document.addEventListener('DOMContentLoaded', function() {
      const btn = document.getElementById('btn-theme');
      if (btn) btn.textContent = sauvegarde === 'clair' ? 'Mode sombre' : 'Mode clair';
   });
})();

// === Lightbox images ===
(function() {
   let lightbox;

   function creer() {
      if (lightbox) return;
      lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = '<span class="ferme">&times;</span><img alt=""><div class="info-bas"></div>';
      document.body.appendChild(lightbox);
      lightbox.querySelector('.ferme').addEventListener('click', fermer);
      lightbox.addEventListener('click', function(e) {
         if (e.target === lightbox) fermer();
      });
   }

   function ouvrir(src, info) {
      creer();
      lightbox.querySelector('img').src = src;
      lightbox.querySelector('.info-bas').textContent = info || '';
      lightbox.classList.add('actif');
   }

   function fermer() {
      if (lightbox) lightbox.classList.remove('actif');
   }

   document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') fermer();
   });

   document.addEventListener('DOMContentLoaded', function() {
      document.querySelectorAll('.vignette').forEach(function(v) {
         v.addEventListener('click', function() {
            const img = v.querySelector('img');
            const info = v.querySelector('.infos');
            ouvrir(img.dataset.grand || img.src, info ? info.textContent : '');
         });
      });

      // Calcul dimensions images apres chargement
      document.querySelectorAll('.vignette img').forEach(function(img) {
         function maj() {
            const v = img.closest('.vignette');
            const infos = v && v.querySelector('.infos');
            if (!infos) return;
            const dimsExist = infos.querySelector('.dims');
            if (dimsExist) return;
            const d = document.createElement('div');
            d.className = 'dims';
            d.textContent = img.naturalWidth + ' x ' + img.naturalHeight + ' px';
            infos.appendChild(d);
         }
         if (img.complete) maj();
         else img.addEventListener('load', maj);
      });
   });
})();

// === Lecteur musique popup persistant ===
(function() {
   window.ouvrirLecteur = function(racine) {
      const url = (racine || '') + 'lecteur.html';
      const fenetre = window.open(url, 'lecteur-musique', 'width=420,height=560,resizable=yes,scrollbars=no');
      if (fenetre) fenetre.focus();
   };
})();

// === Notification injection externe non bloquante ===
window.addEventListener('error', function(e) {
   // Empeche les erreurs de ressources externes de casser le site
   if (e.target && (e.target.tagName === 'LINK' || e.target.tagName === 'SCRIPT' || e.target.tagName === 'IMG')) {
      e.preventDefault();
   }
}, true);
