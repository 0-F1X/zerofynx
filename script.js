// Démonstration du haut de page : des pubs s'ouvrent, puis Zerofynx les referme.
(() => {
  const demo = document.querySelector('.demo');
  const compteur = document.getElementById('compteur-demo');
  const rejouer = document.getElementById('rejouer');
  if (!demo) return;

  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const etapes = ['p1-on', 'p2-on', 'bande-on', 'p3-on'];
  let minuteurs = [];

  function lancer() {
    minuteurs.forEach(clearTimeout);
    minuteurs = [];
    demo.classList.remove('nettoye', ...etapes);
    compteur.textContent = '0';

    if (reduit) {                       // mouvement réduit : on montre directement le résultat
      demo.classList.add('nettoye');
      compteur.textContent = '4';
      return;
    }
    etapes.forEach((classe, i) => {
      minuteurs.push(setTimeout(() => demo.classList.add(classe), 500 + i * 450));
    });
    minuteurs.push(setTimeout(() => {
      demo.classList.add('nettoye');
      let n = 0;
      const pas = setInterval(() => { n++; compteur.textContent = n; if (n >= 4) clearInterval(pas); }, 90);
    }, 500 + etapes.length * 450 + 900));
  }

  rejouer.addEventListener('click', lancer);
  lancer();
})();
