/* ───────── Datos por confirmar: completa aquí ───────── */
const CONFIG = {
  whatsapp: '',    // ej: '569XXXXXXXX' (sin + ni espacios). Vacío = WhatsApp pide elegir contacto
  urlResenas: '',  // enlace a las reseñas
  // Precios vigentes entregados por la viña (clave = nombre de la imagen). Sin precio = $xxxxx (provisorio).
  precios: {
    // 'vino-cabernet-reserva': 6990,
  }
};
const formatoCLP = n => '$' + Number(n).toLocaleString('es-CL');

/* ───────── Catálogo (ficha = frente, relato = dorso) ───────── */
const VINEDO_MAJADILLA = 'de nuestro campo ubicado en Majadilla, en el Valle de Curicó. Viñedos plantados en laderas de cerros con más de 30 grados de pendiente de exposición sur. Los suelos son de origen granítico, profundos pero con fuerte presencia de rocas en descomposición combinado con arcillas de buena retención de agua.';
const MATAQUITO = 'Fuertemente influenciado por el río Mataquito que refresca las tardes, permitiendo una maduración lenta y homogénea.';
const ESPALDERA = 'Sistema de conducción en espaldera, con rendimientos de 8.000 Kg/HA. Manejo de follaje para la buena aireación de los racimos. ' + MATAQUITO;

const VINOS = [
  { nombre:'Cabernet Sauvignon', linea:'Reserva', alcohol:'13,5%', maridaje:'Para todo momento',
    img:'vino-cabernet-reserva', vinedo:['vina-cabernet'],
    relato:['Una selección de uvas Cabernet Sauvignon, de los viñedos ' + VINEDO_MAJADILLA, ESPALDERA] },
  { nombre:'Syrah', linea:'Gran Reserva', alcohol:'14,1%', maridaje:'Carnes rojas y queso',
    img:'vino-syrah', vinedo:['vina-syrah'],
    relato:['Una selección de uvas Syrah, de los viñedos ' + VINEDO_MAJADILLA,
      'Sistema de conducción Gobelet, con cuatro racimos por planta y con un manejo de follaje para la buena aireación de los racimos. ' + MATAQUITO] },
  { nombre:'Merlot', linea:'Reserva', alcohol:'13,5%', maridaje:'Pastas con boloñesa, pizzas, jamón, carnes blancas, quesos',
    img:'vino-merlot', vinedo:['vina-merlot'],
    relato:['Los viñedos están ubicados en Rauco, en el Valle de Curicó, Km 8 de la ruta J-60 hacia la costa. Las parras se encuentran plantadas en suelos profundos franco arcillosos de origen aluvial, favoreciendo la concentración de la fruta para obtener un vino de taninos aterciopelados.',
      'Con manejos de canopia suaves durante primavera-verano, se busca principalmente mantener un follaje ventilado que facilite una madurez homogénea de los racimos.'] },
  { nombre:'Cabernet S. Carménère', linea:'Gran Reserva', alcohol:'14%', maridaje:'Carnes rojas asadas, pastas y pizzas. Sírvase preferentemente entre 16-17 °C.',
    img:'vino-cab-carmenere', vinedo:['vina-mix-carmenere','vina-mix-cabernet'],
    relato:['Una selección de uvas Cabernet Sauvignon y Carménère, de los viñedos ' + VINEDO_MAJADILLA, ESPALDERA] },
  { nombre:'Cabernet Sauvignon', linea:'Premium', alcohol:'14,2%', maridaje:'Carnes rojas, pastas con salsa boloñesa, cordero con salsa Cabernet y champiñones. Sírvase entre 16-18 °C.',
    img:'vino-cabernet-premium', vinedo:['vina-cabernet'],
    relato:['Los viñedos están ubicados en Majadilla, en el Valle de Curicó, en el Km 26 de la ruta hacia la costa.',
      'Las viñas se encuentran plantadas en laderas de cerros pronunciadas con más de 30 grados de pendiente con exposición sur. Los suelos son de origen granítico, con arcillas y presencia de roca en descomposición.',
      'Las parras están conducidas en espaldera. Con manejos de canopia suaves durante primavera-verano, buscando principalmente mantener un follaje correcto que facilite una madurez homogénea de los racimos. Gracias a su ubicación, exposición sur sobre el río Mataquito y el viento que refresca las bayas durante la tarde, características inigualables de este pequeño cajón, podemos obtener las uvas necesarias para nuestro vino Premium; reconocido por su excelencia y calidad.'] },
  { nombre:'Carménère', linea:'Gran Reserva', alcohol:'14%', maridaje:'Ideal para acompañar risottos, carnes magras al horno, aves de caza y quesos maduros. Sírvase entre 16-17 °C.',
    img:'vino-carmenere', vinedo:['vina-carmenere'],
    relato:['Nuestro Carménère proviene de parcelas seleccionadas de los viñedos de Majadilla, ubicados en el Valle de Curicó a 59 km en línea recta del océano Pacífico. Las viñas se encuentran plantadas en el cerro con más de 45 grados de pendiente sobre suelos profundos franco-arcillosos y roca en descomposición.',
      'La geografía del lugar, Cordillera de la Costa y río Mataquito, son responsables de la calidad de nuestras cepas. Por un lado la cordillera nos protege del sol intenso y por el otro, el río refresca las tardes, permitiendo una maduración lenta y homogénea. Con la buena amplitud térmica entre el día y la noche logramos obtener taninos redondos y colores profundos.',
      'Sistema de conducción en espaldera vertical en ladera de exposición sur. Manejo de follaje para la buena aireación de los racimos.'] },
  { nombre:'Sauvignon Blanc', linea:'Reserva', alcohol:'12,9%', maridaje:'Ostras, mariscos, ceviches y carpaccios, queso de cabra y queso fresco. Sírvase entre 8-10 °C.',
    img:'vino-sauvignon-mataquito', vinedo:['vina-blanco'],
    relato:['Los viñedos están ubicados en el valle de Curicó, a 59 km en línea recta del mar. En el campo de Majadilla, las parras de Sauvignon Blanc están conducidas en espalderas sobre un suelo permeable de lecho de río, franco arenoso, de buena profundidad. Fuertemente influenciado por el río Mataquito, que refresca las tardes veraniegas ayudando a mantener la frescura y acidez de los vinos blancos.'] },
  { nombre:'Sauvignon Blanc', linea:'Reserva', alcohol:'13%', maridaje:'Ensaladas, mariscos y quesos frescos. Sírvase entre 9-10 °C.',
    img:'vino-sauvignon-sanantonio', vinedo:['vina-blanco'],
    relato:['Los viñedos están ubicados en el valle de San Antonio a 3 km en línea recta del mar. Plantados en suaves lomajes de suelos graníticos con textura arcillosa. Las viñas son conducidas en espaldera vertical. Las podas están orientadas a lograr rendimientos bajos y racimos medianos. Viñedo con vigor moderado hacia la cosecha, de manera de conservar un muy buen nivel de cobertura de los racimos, lo que permite llegar a cosecha con buen nivel de aromas en sus pieles.'] }
];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const enlaceWA = (texto, numero = '') => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

/* ───────── Tarjetas ───────── */
const pista = $('#pista');
pista.innerHTML = VINOS.map((v, i) => {
  const titulo = `${v.nombre} ${v.linea}`;
  const consulta = enlaceWA(`Hola, quiero consultar la disponibilidad del ${titulo} de Raíces.`, CONFIG.whatsapp);
  return `
  <li class="vino" aria-label="${titulo}, ${i + 1} de ${VINOS.length}">
    <div class="giro">
      <div class="cara frente">
        <button type="button" class="botella" aria-label="Ver el origen de ${titulo}">
          <picture><source media="(max-width:900px)" srcset="img/movil/${v.img}.webp"><img src="img/${v.img}.webp" alt="Botella Raíces ${titulo}" draggable="false"${i > 3 ? ' loading="lazy"' : ''}></picture>
          <span aria-hidden="true">Ver origen ⟳</span>
        </button>
        <div class="ficha">
          <p class="marca">Raíces, vinos del campo Las Pitras</p>
          <h3>${v.nombre}</h3>
          <p class="linea">${v.linea}</p>
          <dl><dt>Alcohol</dt><dd>${v.alcohol}</dd><dt>Volumen</dt><dd>750cc</dd><dt>Maridaje</dt><dd>${v.maridaje}</dd></dl>
          <p class="precio">Precio vigente<strong>${CONFIG.precios[v.img] ? formatoCLP(CONFIG.precios[v.img]) : '$xxxxx'}</strong></p>
          <a class="btn btn-verde" href="${consulta}" target="_blank" rel="noopener">Consultar disponibilidad <span class="flecha">↗</span></a>
        </div>
      </div>
      <div class="cara dorso" inert>
        <h4><small>${v.linea} · Su origen</small>${v.nombre}</h4>
        <div class="relato" tabindex="0">${v.relato.map(p => `<p>${p}</p>`).join('')}</div>
        <div class="vinedo">${v.vinedo.map(f => `<picture><source media="(max-width:900px)" srcset="img/movil/${f}.webp"><img src="img/${f}.webp" alt="Viñedo de origen" draggable="false" loading="lazy"></picture>`).join('')}</div>
        <button type="button" class="volver">⟲ Volver a la ficha</button>
      </div>
    </div>
  </li>`;
}).join('');

const tarjetas = $$('.vino', pista);

function voltear(tarjeta, abrir, enfocar) {
  if (abrir) tarjetas.forEach(t => t !== tarjeta && voltear(t, false));
  tarjeta.classList.toggle('volteada', abrir);
  $('.frente', tarjeta).inert = abrir;
  $('.dorso', tarjeta).inert = !abrir;
  if (abrir) { const r = $('.relato', tarjeta); r.scrollTop = 0; marcarMas(r); }
  if (enfocar) $(abrir ? '.volver' : '.botella', tarjeta).focus({ preventScroll: true });
}

// desvanece el borde inferior cuando queda texto por leer
function marcarMas(r) { r.classList.toggle('hay-mas', r.scrollHeight - r.clientHeight - r.scrollTop > 4); }
$$('.relato').forEach(r => r.addEventListener('scroll', () => marcarMas(r), { passive: true }));

let arrastro = false;
pista.addEventListener('click', e => {
  const tarjeta = e.target.closest('.vino');
  if (!tarjeta || (arrastro && e.detail !== 0) || e.target.closest('a')) return;
  // el teclado dispara click con detail 0: en ese caso movemos el foco
  voltear(tarjeta, !tarjeta.classList.contains('volteada'), e.detail === 0);
});
addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const abierta = $('.vino.volteada');
  if (abierta) voltear(abierta, false, true);
  cerrarMenu();
});

/* ───────── Carrusel ───────── */
const flechas = $$('.control');
const paso = () => tarjetas[1].offsetLeft - tarjetas[0].offsetLeft;
flechas.forEach(b => b.addEventListener('click', () =>
  pista.scrollBy({ left: paso() * Number(b.dataset.mover), behavior: sinMovimiento ? 'auto' : 'smooth' })));

function actualizarCarrusel() {
  const max = pista.scrollWidth - pista.clientWidth;
  const x = pista.scrollLeft;
  flechas[0].disabled = x <= 4;
  flechas[1].disabled = x >= max - 4;
  const visible = pista.clientWidth / pista.scrollWidth;
  const barra = $('.barra span');
  barra.style.width = `${visible * 100}%`;
  barra.style.marginLeft = `${(x / pista.scrollWidth) * 100}%`;
  const cuantos = Math.max(1, Math.floor((pista.clientWidth + 24) / paso()));
  const primero = x >= max - 4 ? VINOS.length - cuantos + 1 : Math.round(x / paso()) + 1;
  const ultimo = Math.min(VINOS.length, primero + cuantos - 1);
  const texto = `${cuantos > 1 ? `${primero}–${ultimo}` : primero} de ${VINOS.length}`;
  if ($('.contador').textContent !== texto) $('.contador').textContent = texto;
}
pista.addEventListener('scroll', actualizarCarrusel, { passive: true });
addEventListener('resize', actualizarCarrusel);
actualizarCarrusel();

/* Arrastrar con el mouse (en táctil el deslizamiento es nativo) */
let inicioX = null, inicioScroll = 0;
pista.addEventListener('pointerdown', e => {
  arrastro = false;
  if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a, .relato, .volver')) return;
  inicioX = e.clientX; inicioScroll = pista.scrollLeft;
});
addEventListener('pointermove', e => {
  if (inicioX === null) return;
  const d = e.clientX - inicioX;
  if (Math.abs(d) > 6) { arrastro = true; pista.classList.add('arrastrando'); }
  if (arrastro) pista.scrollLeft = inicioScroll - d;
});
addEventListener('pointerup', () => { inicioX = null; pista.classList.remove('arrastrando'); });

/* ───────── WhatsApp y reseñas ───────── */
const compartir = enlaceWA(`Te comparto Raíces, vinos del campo Las Pitras ${location.protocol.startsWith('http') ? location.href.split('#')[0] : ''}`.trim());
const consultar = enlaceWA('Hola, quiero saber más sobre los vinos Raíces.', CONFIG.whatsapp);
$$('[data-wa]').forEach(a => a.href = a.dataset.wa === 'compartir' ? compartir : consultar);

let tiempoAviso;
function avisar(texto) {
  const a = $('.aviso');
  a.textContent = texto; a.classList.add('ver');
  clearTimeout(tiempoAviso);
  tiempoAviso = setTimeout(() => a.classList.remove('ver'), 3200);
}
const resenas = $('#resenas');
// Sin enlace configurado no se muestra un botón que no lleva a ninguna parte (información vigente, estándar E3)
if (CONFIG.urlResenas) resenas.href = CONFIG.urlResenas;
else { resenas.hidden = true; $('.resenas-texto').hidden = true; }

/* ───────── Menú móvil ───────── */
const menu = $('#menu'), botonMenu = $('.menu-btn');
function cerrarMenu() {
  menu.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}
botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', abierto);
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});
menu.addEventListener('click', e => e.target.closest('a') && cerrarMenu());

/* ───────── Animaciones de scroll ───────── */
const observador = new IntersectionObserver(entradas => entradas.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); observador.unobserve(e.target); }
}), { threshold: .12 });
$$('.revela').forEach(el => observador.observe(el));

const header = $('.header'), progreso = $('.progreso'), fondo = $('.hero-fondo');
const secciones = ['historia', 'vinos', 'proceso'].map(id => document.getElementById(id));
function alDesplazar() {
  const y = scrollY;
  // histéresis: evita que el header parpadee cerca del umbral
  if (y > 90) header.classList.add('compacto'); else if (y < 20) header.classList.remove('compacto');
  progreso.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  if (!sinMovimiento && y < innerHeight) fondo.style.setProperty('--paralaje', `${y * .18}px`);
  const actual = secciones.find(s => { const r = s.getBoundingClientRect(); return r.top <= innerHeight * .4 && r.bottom > innerHeight * .4; });
  $$('.menu a:not(.btn)').forEach(a => a.classList.toggle('activo', !!actual && a.hash === `#${actual.id}`));
}
addEventListener('scroll', alDesplazar, { passive: true });
alDesplazar();

/* ───────── Pase de fotos y galería ───────── */
const pase = $('.pase'), diapos = $$('.pase-fotos img'), puntos = $('.pase-puntos');
const abrirGaleria = $('.pase-abrir'), galeria = $('#galeria'), pausa = $('.pase-pausa');
puntos.innerHTML = diapos.map(() => '<i></i>').join('');
let foto = 0, pausado = sinMovimiento, paseVisible = false, encima = false;
function mostrarFoto(n) {
  foto = n % diapos.length;
  diapos.forEach((d, i) => d.classList.toggle('activa', i === foto));
  [...puntos.children].forEach((p, i) => p.classList.toggle('activo', i === foto));
}
function pintarPausa() {
  pausa.textContent = pausado ? '▶' : '❚❚';
  pausa.setAttribute('aria-label', pausado ? 'Reanudar el pase de fotos' : 'Pausar el pase de fotos');
}
mostrarFoto(0); pintarPausa();
setInterval(() => { if (!pausado && paseVisible && !encima && !document.hidden) mostrarFoto(foto + 1); }, 3500);
new IntersectionObserver(([e]) => paseVisible = e.isIntersecting).observe(pase);
abrirGaleria.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') encima = true; });
abrirGaleria.addEventListener('pointerleave', () => encima = false);
pausa.addEventListener('click', () => { pausado = !pausado; pintarPausa(); });

function verGaleria(abrir) {
  galeria.classList.toggle('abierta', abrir);
  galeria.inert = !abrir;
  abrirGaleria.setAttribute('aria-expanded', abrir);
  $('.pase-texto').textContent = abrir ? 'Cerrar galería ✕' : 'Ver galería · 14 fotos';
  $('.ver-galeria').textContent = abrir ? 'Cerrar galería' : 'Ver galería de fotos';
  $('.ver-galeria').setAttribute('aria-expanded', abrir);
}
function irAGaleria() {
  verGaleria(true);
  setTimeout(() => $('.galeria-top').scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' }), 350);
}
abrirGaleria.addEventListener('click', () => galeria.classList.contains('abierta') ? verGaleria(false) : irAGaleria());
$('.ver-galeria').addEventListener('click', () => galeria.classList.contains('abierta') ? verGaleria(false) : irAGaleria());
$('.galeria-cerrar').addEventListener('click', () => {
  verGaleria(false);
  abrirGaleria.focus({ preventScroll: true });
  $('#historia').scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth' });
});

/* ───────── Recorrido del proceso ───────── */
const recorrido = $('.recorrido'), panel = $('#recorrido-panel'), pestana = $('.recorrido-pestana');
const etapas = $$('.etapa'), pasosNav = $$('.recorrido-nav button');
let etapa = 0;
function irEtapa(n) {
  etapa = (n + etapas.length) % etapas.length;
  etapas.forEach((el, i) => { el.classList.toggle('activa', i === etapa); el.inert = i !== etapa; });
  pasosNav.forEach((b, i) => i === etapa ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  panel.scrollTop = 0;
}
function verRecorrido(abrir) {
  recorrido.classList.toggle('abierto', abrir);
  panel.inert = !abrir;
  pestana.setAttribute('aria-expanded', abrir);
  if (abrir) { irEtapa(0); $('#proceso').scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth' }); }
}
irEtapa(0);
pestana.addEventListener('click', () => verRecorrido(!recorrido.classList.contains('abierto')));
$('.r-cerrar').addEventListener('click', () => { verRecorrido(false); pestana.focus({ preventScroll: true }); });
$('.r-siguiente').addEventListener('click', () => irEtapa(etapa + 1));
$('.r-anterior').addEventListener('click', () => irEtapa(etapa - 1));
pasosNav.forEach(b => b.addEventListener('click', () => irEtapa(Number(b.dataset.etapa))));
recorrido.addEventListener('keydown', e => {
  if (!recorrido.classList.contains('abierto')) return;
  if (e.key === 'ArrowRight') irEtapa(etapa + 1);
  if (e.key === 'ArrowLeft') irEtapa(etapa - 1);
  if (e.key === 'Escape') { verRecorrido(false); pestana.focus({ preventScroll: true }); }
});
// deslizar con el dedo
let toqueX = null, toqueY = 0;
panel.addEventListener('touchstart', e => { toqueX = e.touches[0].clientX; toqueY = e.touches[0].clientY; }, { passive: true });
panel.addEventListener('touchend', e => {
  if (toqueX === null) return;
  const dx = e.changedTouches[0].clientX - toqueX, dy = e.changedTouches[0].clientY - toqueY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) irEtapa(etapa + (dx < 0 ? 1 : -1));
  toqueX = null;
});

/* ───────── Origen: historia y viñedos ───────── */
const origen = $('#origen'), citaBtn = $('.cita'), lector = $('.desplazable'), seguir = $('.seguir');
function marcarLector() {
  const queda = lector.scrollHeight - lector.clientHeight - lector.scrollTop > 6;
  lector.classList.toggle('hay-mas', queda);
  seguir.classList.toggle('oculto', !queda);
}
lector.addEventListener('scroll', marcarLector, { passive: true });
addEventListener('resize', marcarLector);
function verOrigen(abrir) {
  origen.classList.toggle('abierto', abrir);
  origen.inert = !abrir;
  citaBtn.setAttribute('aria-expanded', abrir);
  $('.cita-texto').textContent = abrir ? 'Ocultar nuestra historia' : 'Leer nuestra historia';
  if (abrir) {
    lector.scrollTop = 0;
    setTimeout(() => { marcarLector(); origen.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' }); }, 400);
  }
}
citaBtn.addEventListener('click', () => verOrigen(!origen.classList.contains('abierto')));


/* ───────── V5 · M1: visor ampliado de la galería ───────── */
const visor = $('#visor'), visorImg = $('.visor-img'), fotosGaleria = $$('.galeria-item');
let indiceVisor = 0, origenFoco = null;
function pintarVisor(n) {
  indiceVisor = (n + fotosGaleria.length) % fotosGaleria.length;
  const img = $('img', fotosGaleria[indiceVisor]);
  visorImg.src = img.dataset.grande;
  visorImg.alt = img.alt;
  $('.visor-texto').textContent = img.alt;
  $('.visor-contador').textContent = `${indiceVisor + 1} de ${fotosGaleria.length}`;
}
function abrirVisor(n) {
  origenFoco = document.activeElement;
  pintarVisor(n);
  visor.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => visor.classList.add('ver'));
  $('.visor-cerrar').focus({ preventScroll: true });
}
function cerrarVisor() {
  visor.classList.remove('ver');
  document.body.style.overflow = '';
  setTimeout(() => { visor.hidden = true; }, sinMovimiento ? 0 : 280);
  if (origenFoco) origenFoco.focus({ preventScroll: true });
}
fotosGaleria.forEach(b => b.addEventListener('click', () => abrirVisor(Number(b.dataset.indice))));
$('.visor-anterior').addEventListener('click', () => pintarVisor(indiceVisor - 1));
$('.visor-siguiente').addEventListener('click', () => pintarVisor(indiceVisor + 1));
$('.visor-cerrar').addEventListener('click', cerrarVisor);
visor.addEventListener('click', e => { if (e.target === visor) cerrarVisor(); });
visor.addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.stopPropagation(); cerrarVisor(); }
  if (e.key === 'ArrowRight') pintarVisor(indiceVisor + 1);
  if (e.key === 'ArrowLeft') pintarVisor(indiceVisor - 1);
  if (e.key === 'Tab') { // mantiene el foco dentro del visor
    const botones = $$('.visor-btn', visor), i = botones.indexOf(document.activeElement);
    e.preventDefault();
    botones[(i + (e.shiftKey ? -1 : 1) + botones.length) % botones.length].focus();
  }
});
let visorX = null;
visor.addEventListener('touchstart', e => { visorX = e.touches[0].clientX; }, { passive: true });
visor.addEventListener('touchend', e => {
  if (visorX === null) return;
  const dx = e.changedTouches[0].clientX - visorX;
  if (Math.abs(dx) > 50) pintarVisor(indiceVisor + (dx < 0 ? 1 : -1));
  visorX = null;
});

/* ───────── V5 · M2: accesos directos a historia, galería y proceso ───────── */
const acciones = {
  historia: () => origen.classList.contains('abierto')
    ? origen.scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth', block: 'start' })
    : verOrigen(true),
  galeria: irAGaleria
};
$$('[data-accion]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  cerrarMenu();
  acciones[a.dataset.accion]();
}));

/* ───────── Aviso de mayoría de edad ───────── */
(() => {
  const aviso = $('#edad'), contenido = [$('main'), $('header'), $('footer'), $('.saltar')];
  let confirmado = false;
  try { confirmado = sessionStorage.getItem('raices-edad') === 'si'; } catch (e) {}
  if (confirmado) return;
  aviso.hidden = false;
  contenido.forEach(el => el.inert = true);
  document.body.style.overflow = 'hidden';
  $('.edad-si', aviso).focus();
  $('.edad-si', aviso).addEventListener('click', () => {
    try { sessionStorage.setItem('raices-edad', 'si'); } catch (e) {}
    aviso.classList.add('saliendo');
    contenido.forEach(el => el.inert = false);
    document.body.style.overflow = '';
    setTimeout(() => { aviso.hidden = true; }, sinMovimiento ? 0 : 400);
  });
  $('.edad-no', aviso).addEventListener('click', () => {
    $('.edad-botones', aviso).hidden = true;
    $('.edad-negado', aviso).hidden = false;
  });
  aviso.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return; // mantiene el foco dentro del aviso
    const botones = $$('button:not([hidden])', aviso).filter(b => b.offsetParent), i = botones.indexOf(document.activeElement);
    e.preventDefault();
    if (botones.length) botones[(i + (e.shiftKey ? -1 : 1) + botones.length) % botones.length].focus();
  });
})();

/* ───────── Botón Aa: agrandar la letra (accesibilidad) ───────── */
(() => {
  const boton = $('.letra'), niveles = ['normal', 'grande', 'muy grande'];
  let nivel = 0;
  try { nivel = Number(localStorage.getItem('raices-letra')) || 0; } catch (e) {}
  function aplicar(n) {
    nivel = n % niveles.length;
    document.documentElement.classList.remove('letra-1', 'letra-2');
    if (nivel) document.documentElement.classList.add(`letra-${nivel}`);
    boton.setAttribute('aria-pressed', nivel > 0);
    boton.setAttribute('aria-label', `Agrandar la letra (tamaño ${niveles[nivel]})`);
    $('.letra-nivel', boton).textContent = nivel ? `+${nivel}` : '';
    try { localStorage.setItem('raices-letra', nivel); } catch (e) {}
    actualizarCarrusel();
  }
  aplicar(nivel);
  boton.addEventListener('click', () => {
    aplicar(nivel + 1);
    avisar(`Tamaño de letra: ${niveles[nivel]}`);
  });
})();
