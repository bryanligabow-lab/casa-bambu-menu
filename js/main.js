// =====================================================
// CASA BAMBÚ - APP CONTROLLER
// =====================================================
const MenuApp = (function() {
  let initialized = false;

  // Helper: crear elementos
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'class') node.className = attrs[k];
      else if (k === 'html') node.innerHTML = attrs[k];
      else if (k.startsWith('on') && typeof attrs[k] === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
      } else node.setAttribute(k, attrs[k]);
    }
    children.forEach(c => {
      if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  // Render menu sections (food/drinks)
  function renderMenuSections() {
    const container = document.getElementById('sectionsContainer');
    MENU_SECTIONS.forEach(section => {
      const sec = el('div', { class: 'section', id: 'sec-' + section.id });

      const header = el('div', { class: 'section-header' });
      const titleWrap = el('div');
      titleWrap.appendChild(el('h2', { class: 'section-title' }, [section.icon + ' ' + section.title]));
      if (section.subtitle) {
        titleWrap.appendChild(el('div', { class: 'section-subtitle' }, [section.subtitle]));
      }
      header.appendChild(titleWrap);
      header.appendChild(el('span', { class: 'section-note' }, ['Precios no incluyen IVA']));
      sec.appendChild(header);

      const grid = el('div', { class: 'items-grid' });
      section.items.forEach(item => {
        const card = el('div', { class: 'item-card' });
        const head = el('div', { class: 'item-head' }, [
          el('div', { class: 'item-name' }, [item.name]),
          el('div', { class: 'item-price' }, ['$' + item.price.toFixed(2)])
        ]);
        card.appendChild(head);
        card.appendChild(el('div', { class: 'item-desc' }, [item.desc]));

        // tags
        const tags = [];
        if (item.isNew) tags.push({ cls: 'new', txt: 'Nuevo' });
        if (item.veggie) tags.push({ cls: 'veggie', txt: 'Veggie' });
        if (item.spicy) tags.push({ cls: 'spicy', txt: 'Picante' });
        if (item.premium) tags.push({ cls: 'premium', txt: 'Premium' });
        if (item.promo) tags.push({ cls: 'promo', txt: 'Promo' });
        if (tags.length) {
          const tagWrap = el('div', { class: 'tags' });
          tags.forEach(t => tagWrap.appendChild(el('span', { class: 'tag ' + t.cls }, [t.txt])));
          card.appendChild(tagWrap);
        }
        grid.appendChild(card);
      });
      sec.appendChild(grid);
      container.appendChild(sec);
    });
  }

  // Render nav buttons in sidebar
  function renderNav() {
    const navMain = document.getElementById('navMain');
    const navMenu = document.getElementById('navMenu');

    // Botones principales
    const mainButtons = [
      { id: 'inicio', icon: '🏠', label: 'Inicio' },
      { id: 'servicios', icon: '✨', label: 'Servicios' },
      { id: 'ubicacion', icon: '📍', label: 'Ubicación' },
      { id: 'rewards', icon: '🏆', label: 'Rewards' },
      { id: 'opinar', icon: '💬', label: 'Opinar' }
    ];
    mainButtons.forEach(btn => navMain.appendChild(makeNavBtn(btn)));

    // Botones del menú
    MENU_SECTIONS.forEach(s => navMenu.appendChild(makeNavBtn({ id: s.id, icon: s.icon, label: s.title })));
  }

  function makeNavBtn(btn) {
    return el('button', {
      class: 'nav-btn',
      'data-target': btn.id,
      onclick: () => goTo(btn.id)
    }, [
      el('span', { class: 'ico' }, [btn.icon]),
      el('span', { class: 'label' }, [btn.label]),
      el('span', { class: 'arrow', html: '→' })
    ]);
  }

  // Navegación
  function goTo(id) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const sec = document.getElementById('sec-' + id);
    const btn = document.querySelector('.nav-btn[data-target="' + id + '"]');
    if (sec) sec.classList.add('active');
    if (btn) btn.classList.add('active');
    // Reset scroll de la sección activa
    if (sec) sec.scrollTop = 0;
  }

  // Render rewards
  function renderRewards() {
    const sec = document.getElementById('sec-rewards');
    const rewards = [
      { points: 100, title: 'Cóctel de Bienvenida', desc: 'Recibe un cóctel de la casa al alcanzar 100 puntos.' },
      { points: 250, title: '15% Descuento', desc: 'Aplicable en tu próxima visita a Casa Bambú.' },
      { points: 500, title: 'Cena para 2', desc: 'Una entrada y dos cortes de la casa, completamente gratis.' },
      { points: 1000, title: 'Decoración Gratis', desc: 'Decoración de aniversario o cumpleaños sin costo.' }
    ];

    const wrap = el('div');
    wrap.appendChild(el('div', { class: 'section-header' }, [
      el('div', {}, [el('h2', { class: 'section-title' }, ['🏆 Rewards Casa Bambú'])]),
      el('span', { class: 'section-note' }, ['Acumula puntos en cada visita'])
    ]));

    wrap.appendChild(el('div', { class: 'rewards-hero' }, [
      el('h2', {}, ['Cada visita suma']),
      el('p', {}, ['Por cada $1 que consumas en Casa Bambú acumulas 1 punto. Canjéalos por experiencias únicas, descuentos exclusivos y regalos especiales.'])
    ]));

    const grid = el('div', { class: 'rewards-grid' });
    rewards.forEach(r => {
      grid.appendChild(el('div', { class: 'reward-card' }, [
        el('div', { class: 'reward-points' }, [r.points + ' pts']),
        el('h4', {}, [r.title]),
        el('p', {}, [r.desc])
      ]));
    });
    wrap.appendChild(grid);

    // Tracker
    const userPoints = parseInt(localStorage.getItem('cb_points') || '0', 10);
    wrap.appendChild(el('div', { class: 'points-tracker' }, [
      el('div', { class: 'points-circle' }, [el('span', {}, [String(userPoints)])]),
      el('div', { class: 'points-info' }, [
        el('h4', {}, ['Tus puntos acumulados']),
        el('p', {}, ['Muestra este número a tu mesero para canjear o seguir acumulando.'])
      ]),
      el('button', {
        class: 'btn',
        onclick: () => {
          const pts = parseInt(localStorage.getItem('cb_points') || '0', 10) + 50;
          localStorage.setItem('cb_points', pts);
          showToast('¡+50 puntos añadidos! Total: ' + pts);
          goTo('rewards'); renderRewards();
        }
      }, ['Simular +50 pts'])
    ]));

    sec.innerHTML = '';
    sec.appendChild(wrap);
  }

  // Render Inicio
  function renderInicio() {
    const sec = document.getElementById('sec-inicio');
    sec.innerHTML = '';
    const hero = el('div', { class: 'hero' });
    const logo = el('img', { src: 'assets/logo.svg', alt: 'Casa Bambú', class: 'hero-logo' });
    hero.appendChild(logo);
    hero.appendChild(el('h2', {}, ['Casa Bambú']));
    hero.appendChild(el('p', {}, [RESTAURANT_INFO.description]));
    hero.appendChild(el('p', { class: 'section-subtitle' }, [RESTAURANT_INFO.hashtag]));
    const cta = el('div', { class: 'hero-cta' });
    cta.appendChild(el('button', {
      class: 'btn primary',
      onclick: () => goTo('aperitivos')
    }, ['Ver Menú →']));
    cta.appendChild(el('button', {
      class: 'btn',
      onclick: () => goTo('servicios')
    }, ['Servicios']));
    cta.appendChild(el('button', {
      class: 'btn',
      onclick: () => goTo('cocteles')
    }, ['Cócteles 🍸']));
    hero.appendChild(cta);
    sec.appendChild(hero);
  }

  // Render Servicios
  function renderServicios() {
    const sec = document.getElementById('sec-servicios');
    sec.innerHTML = '';
    sec.appendChild(el('div', { class: 'section-header' }, [
      el('div', {}, [
        el('h2', { class: 'section-title' }, ['✨ Servicios']),
        el('div', { class: 'section-subtitle' }, ['Todo lo que ofrecemos en Casa Bambú'])
      ])
    ]));

    const grid = el('div', { class: 'services-grid' });

    // Menú
    grid.appendChild(serviceCard('🍽️', 'Menú Completo', 'Descubre nuestra carta de comida y bebidas. Cortes premium importados, cócteles de autor y especialidades.', [
      { txt: 'Ver menú', cls: 'btn primary', click: () => goTo('aperitivos') }
    ]));

    // Reservas
    grid.appendChild(serviceCard('📞', 'Reservas', 'Asegura tu mesa con vista al atardecer. Atendemos por WhatsApp y teléfono directo.', [
      { txt: 'WhatsApp', cls: 'btn primary', href: RESTAURANT_INFO.contact.whatsapp },
      { txt: 'Llamar', cls: 'btn', href: 'tel:+593' + RESTAURANT_INFO.contact.phone1 }
    ]));

    // Decoraciones
    const decoCard = el('div', { class: 'service-card' });
    decoCard.appendChild(el('div', { class: 'service-icon' }, ['🎂']));
    decoCard.appendChild(el('h3', {}, ['Decoraciones']));
    decoCard.appendChild(el('p', {}, ['Hacemos de tu celebración un momento inolvidable.']));
    const decoList = el('ul', { class: 'deco-list' });
    RESTAURANT_INFO.decorations.forEach(d => {
      decoList.appendChild(el('li', {}, [
        d.name,
        el('strong', {}, ['$' + d.price])
      ]));
    });
    decoCard.appendChild(decoList);
    decoCard.appendChild(el('a', {
      class: 'btn primary', href: RESTAURANT_INFO.contact.whatsapp, target: '_blank'
    }, ['Reservar Decoración']));
    grid.appendChild(decoCard);

    // Delivery
    grid.appendChild(serviceCard('🛵', 'Pide a Domicilio', 'Disfruta Casa Bambú desde casa. Pedidos a través de PedidosYa App.', [
      { txt: 'Delivery', cls: 'btn primary', href: RESTAURANT_INFO.delivery.url }
    ]));

    // Eventos
    grid.appendChild(serviceCard('🎉', 'Eventos Privados', 'Espacios para grupos, cumpleaños, aniversarios y eventos corporativos con vista a la ciudad.', [
      { txt: 'Consultar', cls: 'btn primary', href: RESTAURANT_INFO.contact.whatsapp }
    ]));

    sec.appendChild(grid);
  }

  function serviceCard(icon, title, desc, buttons) {
    const card = el('div', { class: 'service-card' });
    card.appendChild(el('div', { class: 'service-icon' }, [icon]));
    card.appendChild(el('h3', {}, [title]));
    card.appendChild(el('p', {}, [desc]));
    const btnRow = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' });
    buttons.forEach(b => {
      if (b.href) {
        btnRow.appendChild(el('a', { class: b.cls, href: b.href, target: '_blank' }, [b.txt]));
      } else {
        btnRow.appendChild(el('button', { class: b.cls, onclick: b.click }, [b.txt]));
      }
    });
    card.appendChild(btnRow);
    return card;
  }

  // Render Ubicación
  function renderUbicacion() {
    const sec = document.getElementById('sec-ubicacion');
    sec.innerHTML = '';
    sec.appendChild(el('div', { class: 'section-header' }, [
      el('div', {}, [
        el('h2', { class: 'section-title' }, ['📍 Ubicación']),
        el('div', { class: 'section-subtitle' }, ['Cerro Bombolí — Vista panorámica'])
      ])
    ]));

    const card = el('div', { class: 'location-card' });
    const map = el('div', { class: 'map-thumb' }, [el('div', { class: 'pin' }, ['📍'])]);
    const info = el('div');
    info.appendChild(el('h3', { style: 'font-family:Playfair Display,Georgia,serif;color:var(--cream);font-size:24px;margin-bottom:10px;' }, [RESTAURANT_INFO.location.address]));
    info.appendChild(el('p', { style: 'color:var(--text-mute);margin-bottom:14px;font-size:14px;' }, [RESTAURANT_INFO.location.reference]));
    info.appendChild(el('div', { style: 'display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--text);margin-bottom:18px;' }, [
      el('div', {}, ['🕒 ' + RESTAURANT_INFO.schedule.days + ' · ' + RESTAURANT_INFO.schedule.hours]),
      el('div', {}, ['📞 ' + RESTAURANT_INFO.contact.phone1 + ' / ' + RESTAURANT_INFO.contact.phone2]),
      el('div', {}, ['📧 ' + RESTAURANT_INFO.contact.email])
    ]));
    const btnRow = el('div', { style: 'display:flex;gap:10px;flex-wrap:wrap;' });
    btnRow.appendChild(el('a', { class: 'btn primary', href: RESTAURANT_INFO.location.mapUrl, target: '_blank' }, ['Cómo Llegar']));
    btnRow.appendChild(el('a', { class: 'btn', href: RESTAURANT_INFO.contact.whatsapp, target: '_blank' }, ['WhatsApp']));
    info.appendChild(btnRow);
    card.appendChild(map);
    card.appendChild(info);
    sec.appendChild(card);

    // Payment info
    sec.appendChild(el('div', {
      style: 'margin-top:22px;padding:16px;background:var(--bg-card);border:1px solid rgba(212,175,55,0.15);border-radius:12px;color:var(--text-mute);font-size:12px;text-align:center;'
    }, ['💳 ' + RESTAURANT_INFO.payment]));
  }

  // Render Opinar (form)
  function renderOpinar() {
    const sec = document.getElementById('sec-opinar');
    sec.innerHTML = '';
    sec.appendChild(el('div', { class: 'section-header' }, [
      el('div', {}, [
        el('h2', { class: 'section-title' }, ['💬 Tu Opinión']),
        el('div', { class: 'section-subtitle' }, ['Tu experiencia nos importa'])
      ])
    ]));

    const form = el('form', { class: 'opinion-form', id: 'opinionForm', onsubmit: handleFormSubmit });

    // Nombre
    form.appendChild(formGroup('Tu Nombre',
      el('input', { type: 'text', name: 'name', required: 'true', placeholder: '¿Cómo te llamas?' })
    ));

    // Ratings
    const ratings = [
      { key: 'atencion', label: 'Atención', icon: '👨‍🍳' },
      { key: 'ambiente', label: 'Ambiente', icon: '🌿' },
      { key: 'comida', label: 'Comida', icon: '🍽️' }
    ];

    ratings.forEach(r => {
      const group = el('div', { class: 'form-group' });
      group.appendChild(el('label', {}, ['Califica: ' + r.label]));
      const row = el('div', { class: 'rating-row' });
      row.appendChild(el('div', { class: 'rating-label' }, [
        el('span', { class: 'rating-icon' }, [r.icon]),
        r.label
      ]));
      const ratingDiv = el('div', { class: 'rating', 'data-key': r.key });
      for (let i = 1; i <= 5; i++) {
        const star = el('span', {
          class: 'star',
          'data-value': i,
          onclick: function() {
            const parent = this.parentNode;
            const value = parseInt(this.dataset.value, 10);
            parent.dataset.value = value;
            parent.querySelectorAll('.star').forEach(s => {
              s.classList.toggle('active', parseInt(s.dataset.value, 10) <= value);
            });
          }
        }, ['★']);
        ratingDiv.appendChild(star);
      }
      row.appendChild(ratingDiv);
      group.appendChild(row);
      form.appendChild(group);
    });

    // Comentario
    form.appendChild(formGroup('Comentario',
      el('textarea', { name: 'comment', placeholder: 'Cuéntanos cómo fue tu experiencia...' })
    ));

    // Submit
    const submitRow = el('div', { class: 'submit-row' });
    submitRow.appendChild(el('button', { type: 'submit', class: 'btn primary' }, ['Enviar Opinión ✨']));
    form.appendChild(submitRow);

    sec.appendChild(form);
  }

  function formGroup(labelText, input) {
    return el('div', { class: 'form-group' }, [
      el('label', {}, [labelText]),
      input
    ]);
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      comment: form.comment.value,
      ratings: {}
    };
    form.querySelectorAll('.rating').forEach(r => {
      data.ratings[r.dataset.key] = parseInt(r.dataset.value || '0', 10);
    });
    if (!data.name || !data.ratings.atencion || !data.ratings.ambiente || !data.ratings.comida) {
      showToast('Por favor completa nombre y calificaciones ⚠️');
      return;
    }
    // Guardar en localStorage
    const reviews = JSON.parse(localStorage.getItem('cb_reviews') || '[]');
    reviews.push({ ...data, date: new Date().toISOString() });
    localStorage.setItem('cb_reviews', JSON.stringify(reviews));
    showToast('¡Gracias ' + data.name + '! Tu opinión es muy valiosa 🌿');
    // +25 pts por opinar
    const pts = parseInt(localStorage.getItem('cb_points') || '0', 10) + 25;
    localStorage.setItem('cb_points', pts);
    form.reset();
    form.querySelectorAll('.rating').forEach(r => {
      r.dataset.value = '0';
      r.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
    });
  }

  // Toast
  function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  // INIT
  function init() {
    if (initialized) return;
    initialized = true;

    renderNav();
    renderInicio();
    renderServicios();
    renderUbicacion();
    renderRewards();
    renderOpinar();
    renderMenuSections();

    // Bloquear scroll global y wheel
    window.addEventListener('wheel', e => {
      // Permitir scroll dentro de .section.active y .sidebar
      const target = e.target.closest('.section.active, .sidebar');
      if (!target) e.preventDefault();
    }, { passive: false });

    // Bloquear teclas que hacen scroll global
    window.addEventListener('keydown', e => {
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (keys.includes(e.key) && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        if (!e.target.closest('.section.active, .sidebar')) e.preventDefault();
      }
    });

    // Touch scroll bloqueado solo fuera de scroll containers
    let startY = 0;
    window.addEventListener('touchstart', e => { startY = e.touches[0].clientY; }, { passive: true });
    window.addEventListener('touchmove', e => {
      const target = e.target.closest('.section.active, .sidebar');
      if (!target) e.preventDefault();
    }, { passive: false });

    // Inicio activo
    goTo('inicio');
  }

  return { init, goTo, showToast };
})();

window.MenuApp = MenuApp;
