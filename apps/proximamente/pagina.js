/* La declinación y el medallón del tema. Una portada estática no necesita React ni build. */

/* Tema y terminación separados: en genitivo y dativo el acento se desplaza (διδάσκαλος → διδασκάλου). */
const FORMAS = [
  { tema: 'διδάσκαλ', fin: 'ος', caso: 'Nom.', art: 'ὁ', tr: 'el maestro (suj.)', tl: 'didáskalos' },
  { tema: 'διδασκάλ', fin: 'ου', caso: 'Gen.', art: 'τοῦ', tr: 'del maestro', tl: 'didaskálou' },
  { tema: 'διδασκάλ', fin: 'ῳ', caso: 'Dat.', art: 'τῷ', tr: 'para el maestro', tl: 'didaskálōi' },
  { tema: 'διδάσκαλ', fin: 'ον', caso: 'Ac.', art: 'τὸν', tr: 'al maestro (c.d.)', tl: 'didáskalon' },
  { tema: 'διδάσκαλ', fin: 'ε', caso: 'Voc.', art: 'ὦ', tr: '¡oh maestro!', tl: 'didáskale' },
];

(() => {
  const $ = (id) => document.getElementById(id);
  const stem = $('stem');
  const ending = $('ending');
  /* Si la página que carga este fichero no trae la escena, no hay nada que declinar. */
  if (!stem || !ending) return;

  const ghost = $('ghost');
  const apN = $('ap-n');
  const apCaso = $('ap-caso');
  const apArt = $('ap-art');
  const apTema = $('ap-tema');
  const apFin = $('ap-fin');
  const apTr = $('ap-tr');
  const apTl = $('ap-tl');
  const pips = document.querySelector('.pips');

  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let i = 0;
  let pausado = false;
  let reloj = null;

  /* El reflow del medio no sobra: sin él, el navegador junta el quitar y el poner en el
     mismo repintado, no ve ningún cambio de clase y la animación no llega a correr. */
  function relanza(el) {
    if (quieto.matches) return;
    el.classList.remove('swap');
    void el.offsetWidth;
    el.classList.add('swap');
  }

  function pinta(n, animar = true) {
    const f = FORMAS[n];
    if (!f) return;
    const cambiaTema = stem.textContent !== f.tema;
    stem.textContent = f.tema;
    ending.textContent = f.fin;
    if (ghost) ghost.textContent = f.tema + f.fin;
    if (apN) apN.textContent = String(n + 1);
    if (apCaso) apCaso.textContent = f.caso;
    if (apArt) apArt.textContent = f.art;
    if (apTema) apTema.textContent = f.tema;
    if (apFin) apFin.textContent = f.fin;
    if (apTr) apTr.textContent = `«${f.tr}»`;
    if (apTl) apTl.textContent = f.tl;
    if (animar) {
      relanza(ending);
      // El tema solo parpadea cuando cambia de verdad: en tres de los cinco casos es idéntico.
      if (cambiaTema) relanza(stem);
    }
    // `children` es una HTMLCollection, no un array.
    for (const [k, p] of [...pips.children].entries()) {
      p.classList.toggle('on', k === n);
      p.setAttribute('aria-selected', String(k === n));
    }
    i = n;
  }

  function arranca() {
    if (quieto.matches || pausado || reloj) return;
    // Lo que se tarda en leer la forma con su caso y su traducción. Con menos no da tiempo,
    // y con mucho más la portada parece que se ha quedado parada.
    reloj = setInterval(() => pinta((i + 1) % FORMAS.length), 1900);
  }
  function para() {
    clearInterval(reloj);
    reloj = null;
  }

  for (const [k, f] of FORMAS.entries()) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pip';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', f.caso);
    b.addEventListener('click', () => pinta(k));
    // Quien llega con el tabulador quiere mirar el caso que acaba de enfocar; si el reloj
    // siguiera, la palabra le cambiaría debajo mientras la lee. Es el equivalente por
    // teclado del mouseenter de abajo.
    b.addEventListener('focus', () => {
      pausado = true;
      para();
      pinta(k);
    });
    b.addEventListener('blur', () => {
      pausado = false;
      arranca();
    });
    pips.appendChild(b);
  }

  const escena = document.getElementById('kinetic');
  escena.addEventListener('mouseenter', () => {
    pausado = true;
    para();
  });
  escena.addEventListener('mouseleave', () => {
    pausado = false;
    arranca();
  });

  // Con la pestaña de fondo no hay que gastar ciclos declinando.
  document.addEventListener('visibilitychange', () => (document.hidden ? para() : arranca()));
  quieto.addEventListener('change', () => (quieto.matches ? para() : arranca()));

  pinta(0, false);
  arranca();
})();

(() => {
  const boton = document.getElementById('tema');
  const disco = document.getElementById('coin');
  if (!boton || !disco) return;
  const raiz = document.documentElement;

  function sincroniza() {
    const noche = raiz.dataset.theme === 'dark';
    boton.setAttribute('aria-pressed', String(noche));
    boton.setAttribute('aria-label', noche ? 'Cambiar a modo día' : 'Cambiar a modo noche');
    disco.classList.toggle('night', noche);
  }

  boton.addEventListener('click', () => {
    raiz.dataset.theme = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('didaskalos-tema', raiz.dataset.theme);
    } catch {
      /* En modo privado no se guarda; vale para esta visita. */
    }
    sincroniza();
  });

  sincroniza();
})();
