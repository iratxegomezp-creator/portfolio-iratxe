/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const projects = [
  {
    id: 'waveform',
    title: 'Waveform Studio',
    subtitle: 'Identidad y web para productora musical',
    category: 'Identidad Visual',
    categories: ['identidad', 'diseño'],
    year: '2025',
    client: 'Waveform Studio',
    role: 'Diseño & Desarrollo',
    duration: '6 semanas',
    color: '#1A0A2E',
    accent: '#8B5CF6',
    emoji: '🎵',
    description: 'Waveform Studio necesitaba una identidad que hablara el idioma de la música electrónica sin caer en los clichés del sector. El resultado es un sistema visual basado en formas de onda como elemento gráfico central.',
    challenge: 'El estudio llevaba años operando sin una identidad consistente. Cada proyecto se comunicaba de manera distinta, lo que diluía su posicionamiento en un mercado muy competitivo.',
    process: 'Comenzamos con una investigación exhaustiva del sector y de los referentes visuales de la industria musical underground. Identificamos que la mayoría de estudios competidores usaban estéticas muy oscuras y agresivas — una oportunidad para diferenciarse con algo más sofisticado.',
    result: 'La nueva identidad se implementó en web, redes sociales, materiales impresos y el espacio físico del estudio. En los tres meses siguientes al lanzamiento, el estudio registró un aumento notable en solicitudes de proyectos de alto presupuesto.',
    stats: [{ num: '+180%', desc: 'Aumento en consultas' }, { num: '3', desc: 'Meses de implementación' }, { num: '4.9', desc: 'Valoración del cliente' }],
    featured: true,
  },
  {
    id: 'helio',
    title: 'Helio App',
    subtitle: 'Diseño de producto para app de finanzas personales',
    category: 'Diseño de Producto',
    categories: ['diseño', 'desarrollo'],
    year: '2025',
    client: 'Helio Technologies',
    role: 'Product Designer',
    duration: '4 meses',
    color: '#0A1A0A',
    accent: '#22C55E',
    emoji: '💸',
    description: 'Helio es una aplicación de finanzas personales para jóvenes profesionales que no quieren convertirse en expertos en finanzas para gestionar su dinero. El reto: hacer que algo aburrido sea deseable.',
    challenge: 'Las apps de finanzas existentes o son demasiado simples o están sobrecargadas de funciones. Helio necesitaba encontrar el equilibrio: suficientemente potente para ser útil, suficientemente simple para ser usable.',
    process: 'Realizamos más de 40 entrevistas con usuarios potenciales. Descubrimos que el mayor problema no era la falta de herramientas, sino la ansiedad que generaba abrir la app para revisar el estado de las finanzas.',
    result: 'Diseñamos una interfaz que normaliza la revisión diaria de finanzas a través de micro-momentos positivos. El sistema de notificaciones se rediseñó completamente para generar curiosidad en lugar de miedo.',
    stats: [{ num: '92%', desc: 'Retención a 30 días' }, { num: '40+', desc: 'Entrevistas de usuario' }, { num: '4.8★', desc: 'Rating en tienda' }],
    featured: true,
  },
  {
    id: 'terrain',
    title: 'Terrain Maps',
    subtitle: 'Visualización de datos cartográficos en tiempo real',
    category: 'Desarrollo Frontend',
    categories: ['desarrollo'],
    year: '2024',
    client: 'Terrain Labs',
    role: 'Frontend Developer',
    duration: '3 meses',
    color: '#0A100A',
    accent: '#C8FF00',
    emoji: '🗺️',
    description: 'Sistema de visualización de datos geoespaciales para equipos de planeamiento urbano. Procesa y renderiza millones de puntos de datos en tiempo real con una interfaz pensada para no-técnicos.',
    challenge: 'Los datos geoespaciales son complejos por naturaleza. El reto técnico era renderizar grandes volúmenes de datos sin sacrificar la fluidez de la interfaz, manteniendo tiempos de carga por debajo de 2 segundos.',
    process: 'Implementamos una arquitectura de renderizado por capas con WebGL para las visualizaciones más densas. Creamos un sistema de LOD (level of detail) que adapta automáticamente la resolución según el zoom y el dispositivo.',
    result: 'La plataforma procesa ahora conjuntos de datos con más de 10 millones de puntos con fluidez. Los equipos municipales que la usan reportan una reducción del 60% en el tiempo necesario para preparar informes de análisis territorial.',
    stats: [{ num: '10M+', desc: 'Puntos renderizados' }, { num: '<2s', desc: 'Tiempo de carga' }, { num: '60%', desc: 'Menos tiempo en reporting' }],
    featured: true,
  },
  {
    id: 'fauna',
    title: 'Fauna Editorial',
    subtitle: 'Sistema de diseño para publicación digital',
    category: 'Diseño de Producto',
    categories: ['diseño'],
    year: '2024',
    client: 'Fauna Media',
    role: 'Design Lead',
    duration: '8 semanas',
    color: '#1A0A00',
    accent: '#F59E0B',
    emoji: '📖',
    description: 'Fauna es una publicación digital sobre naturaleza y medio ambiente dirigida a una audiencia urbana joven. Necesitaban un sistema de diseño que pudiera escalar con su crecimiento editorial.',
    challenge: 'Con más de 20 colaboradores produciendo contenido cada semana, el diseño se había vuelto inconsistente. Cada artículo tenía su propia estética y la experiencia global de la web era caótica.',
    process: 'Auditoría completa de los 300+ artículos publicados para identificar patrones y anomalías. Entrevistas con el equipo editorial para entender sus flujos de trabajo y restricciones. Documentación de un sistema de componentes en Figma.',
    result: 'El nuevo sistema de diseño incluye 80+ componentes documentados. El tiempo de maquetación de cada artículo se redujo de 45 minutos a 12 minutos. La coherencia visual mejoró radicalmente según las métricas de satisfacción del equipo.',
    stats: [{ num: '80+', desc: 'Componentes documentados' }, { num: '-73%', desc: 'Tiempo de maquetación' }, { num: '300+', desc: 'Artículos migrados' }],
    featured: false,
  },
  {
    id: 'koto',
    title: 'Koto Ceramics',
    subtitle: 'E-commerce y fotografía para artesanía japonesa',
    category: 'Diseño Web',
    categories: ['diseño', 'desarrollo'],
    year: '2024',
    client: 'Koto Ceramics',
    role: 'Diseño & Desarrollo',
    duration: '5 semanas',
    color: '#0A0A0A',
    accent: '#D97706',
    emoji: '🏺',
    description: 'Koto Ceramics produce piezas únicas de cerámica de estilo japonés desde un pequeño taller en Barcelona. Necesitaban una presencia digital que transmitiera la delicadeza y el carácter artesanal de su trabajo.',
    challenge: 'Las tiendas de e-commerce genéricas no pueden capturar la singularidad de cada pieza. Cada cuenco, cada taza es única — la web tenía que reflejar eso sin convertirse en un catálogo.',
    process: 'Diseñamos la experiencia alrededor de la narrativa de cada pieza, dando protagonismo a la historia del proceso de creación. Las fichas de producto incluyen vídeos cortos del proceso de torneado y quemado.',
    result: 'El tiempo medio en la web aumentó a 4:30 minutos (vs 1:15 anteriores). La tasa de conversión mejoró y las ventas de piezas de alto valor (>200€) se triplicaron en los primeros dos meses.',
    stats: [{ num: '4:30', desc: 'Tiempo medio en web' }, { num: '3x', desc: 'Ventas premium' }, { num: '98', desc: 'Puntuación PageSpeed' }],
    featured: false,
  },
  {
    id: 'northwind',
    title: 'Northwind Dashboard',
    subtitle: 'Panel de control para logística de transporte',
    category: 'Desarrollo Frontend',
    categories: ['desarrollo'],
    year: '2023',
    client: 'Northwind Logistics',
    role: 'Frontend Lead',
    duration: '5 meses',
    color: '#000A1A',
    accent: '#3B82F6',
    emoji: '🚛',
    description: 'Dashboard en tiempo real para gestión de flotas de transporte. Supervisa más de 500 vehículos simultáneamente, gestiona rutas, alertas de mantenimiento y reportes de eficiencia.',
    challenge: 'Los operadores trabajaban con 4 herramientas distintas que no se comunicaban entre sí. La falta de visión unificada causaba errores costosos y retrasos en la cadena logística.',
    process: 'Shadowing con operadores durante dos semanas para entender sus flujos de trabajo reales. Mapeo de todos los puntos de decisión críticos en la jornada típica de un operador de flota.',
    result: 'Con el nuevo dashboard, los operadores gestionan todo desde una sola pantalla. El tiempo de respuesta ante incidencias se redujo un 40% y los errores de asignación de rutas cayeron un 78%.',
    stats: [{ num: '500+', desc: 'Vehículos monitorizados' }, { num: '-40%', desc: 'Tiempo de respuesta' }, { num: '-78%', desc: 'Errores de ruta' }],
    featured: false,
  },
  {
    id: 'solstice',
    title: 'Solstice Brand',
    subtitle: 'Marca y comunicación para bebida funcional',
    category: 'Identidad Visual',
    categories: ['identidad'],
    year: '2023',
    client: 'Solstice Drinks',
    role: 'Brand Designer',
    duration: '10 semanas',
    color: '#1A0500',
    accent: '#EF4444',
    emoji: '☀️',
    description: 'Solstice es una nueva bebida funcional con adaptógenos dirigida al mercado de bienestar premium. La marca tenía que competir con gigantes del sector con un presupuesto de startup.',
    challenge: 'El mercado de bebidas funcionales está saturado de estéticas "wellness" muy similares: verdes suaves, tipografías orgánicas, fotografías de naturaleza. Solstice necesitaba romper ese molde.',
    process: 'Inspirados en la iconografía solar de culturas precolombinas y la arquitectura modernista, desarrollamos un sistema visual que combina rigor geométrico con calidez. El resultado es inconfundible en el lineal.',
    result: 'La marca se lanzó en 50 puntos de venta premium en España. En los primeros tres meses, Solstice consiguió distribución en 3 cadenas nacionales y apareció en 8 publicaciones especializadas en lifestyle.',
    stats: [{ num: '50+', desc: 'Puntos de venta' }, { num: '3', desc: 'Cadenas nacionales' }, { num: '8', desc: 'Apariciones en prensa' }],
    featured: false,
  },
];

/* ══════════════════════════════════════
   ROUTER
══════════════════════════════════════ */
const pages = {
  home:     document.getElementById('page-home'),
  projects: document.getElementById('page-projects'),
  detail:   document.getElementById('page-detail'),
};

let currentPage = 'home';
let currentProjectId = null;

function navigateTo(pageName, projectId = null) {
  if (pageName === currentPage && projectId === currentProjectId) return;

  const outgoing = pages[currentPage];
  outgoing.style.opacity = '0';
  outgoing.style.transform = 'translateY(20px)';

  setTimeout(() => {
    outgoing.classList.remove('active');
    outgoing.style.opacity = '';
    outgoing.style.transform = '';

    currentPage = pageName;
    currentProjectId = projectId;

    if (pageName === 'detail' && projectId) renderDetail(projectId);

    const incoming = pages[pageName];
    incoming.classList.add('active');
    incoming.style.opacity = '0';
    incoming.style.transform = 'translateY(20px)';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        incoming.style.transition = 'opacity 0.45s cubic-bezier(0.16,1,0.3,1), transform 0.45s cubic-bezier(0.16,1,0.3,1)';
        incoming.style.opacity = '1';
        incoming.style.transform = 'translateY(0)';
        window.scrollTo({ top: 0, behavior: 'instant' });
        setTimeout(() => {
          incoming.style.transition = '';
          incoming.style.opacity = '';
          incoming.style.transform = '';
          initReveal();
        }, 460);
      });
    });
  }, 280);
}

/* ══════════════════════════════════════
   LINK DELEGATION
══════════════════════════════════════ */
document.addEventListener('click', e => {
  const link = e.target.closest('[data-page]');
  if (link) {
    e.preventDefault();
    const target = link.dataset.page;
    const projectId = link.dataset.project;
    navigateTo(target, projectId || null);
  }

  const anchor = e.target.closest('.nav-anchor');
  if (anchor) {
    e.preventDefault();
    navigateTo('home');
    setTimeout(() => {
      const href = anchor.getAttribute('href');
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  }
});

/* ══════════════════════════════════════
   RENDER: FEATURED CARDS (HOME)
══════════════════════════════════════ */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  const featured = projects.filter(p => p.featured);
  grid.innerHTML = featured.map((p, i) => `
    <div class="feat-card" data-page="detail" data-project="${p.id}" style="background:${p.color}">
      <div class="feat-card-bg" style="background: radial-gradient(ellipse at top right, ${p.accent}22 0%, transparent 60%)"></div>
      <div class="feat-card-overlay"></div>
      <div class="feat-card-arrow">→</div>
      <div class="feat-card-content">
        <div class="feat-card-index">${String(i + 1).padStart(2, '0')}</div>
        <div class="feat-card-title">${p.title}</div>
        <div class="feat-card-tags">
          ${p.categories.map(c => `<span class="tag">${c}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════
   RENDER: PROJECTS LIST
══════════════════════════════════════ */
function renderProjectsList() {
  const list = document.getElementById('projectsList');
  list.innerHTML = projects.map((p, i) => `
    <div class="project-row" data-page="detail" data-project="${p.id}" data-categories='${JSON.stringify(p.categories)}'>
      <div class="project-row-num">${String(i + 1).padStart(2, '0')}</div>
      <div class="project-row-info">
        <div class="project-row-title">${p.title}</div>
        <div class="project-row-sub">${p.subtitle}</div>
      </div>
      <div class="project-row-tags">
        ${p.categories.map(c => `<span class="tag">${c}</span>`).join('')}
      </div>
      <div class="project-row-year">${p.year}</div>
      <div class="project-row-thumb" style="background:${p.color};display:flex;align-items:center;justify-content:center;font-size:40px">${p.emoji}</div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════
   RENDER: DETAIL
══════════════════════════════════════ */
function renderDetail(id) {
  const p = projects.find(pr => pr.id === id);
  if (!p) return;

  const idx = projects.indexOf(p);
  const prev = projects[idx - 1] || projects[projects.length - 1];
  const next = projects[idx + 1] || projects[0];

  const container = document.getElementById('detailContent');
  container.innerHTML = `
    <div class="detail-hero" style="background:${p.color}">
      <div class="detail-hero-bg" style="background: radial-gradient(ellipse at 70% 30%, ${p.accent}33 0%, ${p.color} 60%)"></div>
      <div class="detail-hero-overlay"></div>
      <div class="detail-hero-content">
        <a class="detail-back" data-page="projects">← Volver a proyectos</a>
        <div class="detail-category">${p.category}</div>
        <h1 class="detail-title">${p.title}</h1>
        <div class="detail-meta-row">
          <div class="detail-meta-item">
            <span class="detail-meta-label">Cliente</span>
            <span class="detail-meta-val">${p.client}</span>
          </div>
          <div class="detail-meta-item">
            <span class="detail-meta-label">Rol</span>
            <span class="detail-meta-val">${p.role}</span>
          </div>
          <div class="detail-meta-item">
            <span class="detail-meta-label">Duración</span>
            <span class="detail-meta-val">${p.duration}</span>
          </div>
          <div class="detail-meta-item">
            <span class="detail-meta-label">Año</span>
            <span class="detail-meta-val">${p.year}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="detail-body">
      <div class="detail-section reveal">
        <div class="detail-section-label">Visión general</div>
        <h2>El proyecto</h2>
        <p>${p.description}</p>
      </div>

      <div class="detail-gallery reveal">
        <div class="detail-gallery-item wide" style="background:${p.color};font-size:80px">${p.emoji}</div>
        <div class="detail-gallery-item" style="background:${p.color}; color:${p.accent}; font-size:14px; font-family:'Space Grotesk',sans-serif; font-weight:600; letter-spacing:0.1em; text-transform:uppercase">
          ${p.category}
        </div>
        <div class="detail-gallery-item" style="background:${p.color}; color:${p.accent}; font-size:48px; font-family:'Space Grotesk',sans-serif; font-weight:700; letter-spacing:-0.03em">
          ${p.year}
        </div>
      </div>

      <div class="detail-section reveal">
        <div class="detail-section-label">El reto</div>
        <h2>Problema</h2>
        <p>${p.challenge}</p>
      </div>

      <div class="detail-section reveal">
        <div class="detail-section-label">Metodología</div>
        <h2>Proceso</h2>
        <p>${p.process}</p>
      </div>

      <div class="detail-section reveal">
        <div class="detail-section-label">Impacto</div>
        <h2>Resultados</h2>
        <p>${p.result}</p>
        <div class="detail-results">
          ${p.stats.map(s => `
            <div class="result-card">
              <div class="result-num">${s.num}</div>
              <div class="result-desc">${s.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="detail-nav">
      <div class="detail-nav-prev" data-page="detail" data-project="${prev.id}">
        <span class="detail-nav-dir">← Anterior</span>
        <span class="detail-nav-title">${prev.title}</span>
      </div>
      <div class="detail-nav-next" data-page="detail" data-project="${next.id}">
        <span class="detail-nav-dir">Siguiente →</span>
        <span class="detail-nav-title">${next.title}</span>
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════
   FILTERS
══════════════════════════════════════ */
document.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const filter = btn.dataset.filter;
  document.querySelectorAll('.project-row').forEach(row => {
    if (filter === 'all') {
      row.classList.remove('hidden');
    } else {
      const cats = JSON.parse(row.dataset.categories || '[]');
      row.classList.toggle('hidden', !cats.includes(filter));
    }
  });
});

/* ══════════════════════════════════════
   CURSOR
══════════════════════════════════════ */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.addEventListener('mouseover', e => {
  if (e.target.closest('a, button, [data-page], .feat-card, .project-row, .filter-btn')) {
    document.body.classList.add('cursor-hover');
  }
});

document.addEventListener('mouseout', e => {
  if (e.target.closest('a, button, [data-page], .feat-card, .project-row, .filter-btn')) {
    document.body.classList.remove('cursor-hover');
  }
});

/* ══════════════════════════════════════
   NAV SCROLL
══════════════════════════════════════ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ══════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════ */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════
   HERO COUNTER ANIMATION
══════════════════════════════════════ */
function animateCounter(el, target, duration = 1000) {
  const start = performance.now();
  const update = now => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(eased * target)).padStart(2, '0');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const heroCounter = document.getElementById('heroCounter');
if (heroCounter) {
  setTimeout(() => animateCounter(heroCounter, projects.length, 1200), 600);
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
if (document.getElementById('featuredGrid')) renderFeatured();
renderProjectsList();
initReveal();

// Reveal on scroll for home page
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ══════════════════════════════════════
   HAMBURGER MENU
══════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function toggleMenu(open) {
  hamburger.classList.toggle('open', open);
  if (open) {
    mobileMenu.style.display = 'flex';
    requestAnimationFrame(() => mobileMenu.classList.add('open'));
  } else {
    mobileMenu.classList.remove('open');
    setTimeout(() => { mobileMenu.style.display = ''; }, 360);
  }
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.contains('open');
  toggleMenu(!isOpen);
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', e => {
    toggleMenu(false);
    if (link.classList.contains('mobile-anchor')) {
      e.preventDefault();
      setTimeout(() => {
        navigateTo('home');
        setTimeout(() => {
          const el = document.querySelector('#about');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      }, 360);
    }
  });
});
