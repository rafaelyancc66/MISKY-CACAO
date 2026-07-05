// =========================================================
// MISK'I CACAO — script.js
// Catálogo de sabores, carrito visual, quiz recomendador y testimonios
// =========================================================

// ---------- DATOS DE PRODUCTOS ----------
const PRODUCTS = [
  { id: "lucuma", name: "Lúcuma", desc: "Relleno cremoso de lúcuma de Cusco.", price: 19.90, fruitClass: "fruit-lucuma" },
  { id: "maracuya", name: "Maracuyá", desc: "Relleno de maracuyá fresco de Cusco.", price: 19.90, fruitClass: "fruit-maracuya" },
  { id: "aguaymanto", name: "Aguaymanto", desc: "Relleno agridulce de aguaymanto de Cusco.", price: 19.90, fruitClass: "fruit-aguaymanto" },
  { id: "camucamu", name: "Camu Camu", desc: "Relleno intenso de camu camu de Cusco.", price: 19.90, fruitClass: "fruit-camucamu" },
  { id: "chirimoya", name: "Chirimoya", desc: "Relleno suave de chirimoya de Cusco.", price: 19.90, fruitClass: "fruit-chirimoya" },
  { id: "sauco", name: "Sauco", desc: "Relleno de sauco de Cusco y castañas de Cusco.", price: 19.90, fruitClass: "fruit-sauco" },
  { id: "degustacion", name: "Pack degustación", desc: "Seis mini tabletas para probar todos los sabores Misk'i.", price: 45.00 },
  { id: "pack-seleccion", name: "Pack Selección Cusco", desc: "Estuche de lujo con una fina selección de 3 tabletas clásicas (Lúcuma, Maracuyá, Chirimoya) rellenas con pulpa concentrada de fruta.", price: 59.00 },
  { id: "pack-reserva", name: "Pack Gran Reserva Cusco", desc: "Caja premium con 4 tabletas seleccionadas (Maracuyá, Aguaymanto, Camu Camu, Sauco) más folleto con la historia del origen y maridajes.", price: 79.00 },
  { id: "club", name: "Suscripción Misk'i Club", desc: "Chocolate seleccionado cada mes, directo a tu puerta.", price: 69.00 }
];

// ---------- RECOMENDACIONES DEL QUIZ ----------
const QUIZ_RESULTS = {
  intenso: { productId: "camucamu", text: "Si buscas un sabor intenso y ácido, el Camu Camu es tu tableta: un relleno amazónico potente que despierta los sentidos." },
  dulce: { productId: "lucuma", text: "Para algo dulce y cremoso, la Lúcuma es ideal: un relleno suave con el sabor más querido del Perú." },
  regalo: { productId: "pack-seleccion", text: "Para regalar, nuestro Pack Selección Cusco trae una elegante selección de 3 tabletas en un estuche de lujo." },
  probar: { productId: "degustacion", text: "Si es tu primera vez con Misk'i, el Pack degustación te deja probar los 6 sabores antes de elegir tu favorito." },
  favorito: { productId: "maracuya", text: "El Maracuyá es el favorito de siempre: un equilibrio perfecto entre dulce y ácido en cada bocado." },
  suscripcion: { productId: "club", text: "La Suscripción Misk'i Club te trae chocolate seleccionado cada mes, con descuentos y beneficios exclusivos." }
};

// ---------- TESTIMONIOS ----------
const TESTIMONIALS = [
  { stars: 5, text: "El sabor de la lúcuma es increíble, se siente natural y combina perfecto con el chocolate.", author: "Valeria R." },
  { stars: 5, text: "Los packs de degustación son ideales para probar todos los sabores. ¡Recomendadísimo!", author: "Carlos M." },
  { stars: 5, text: "El aguaymanto me sorprendió, un dulce con un toque ácido único. Ya soy parte del Club.", author: "Daniela P." },
  { stars: 5, text: "Pedí el pack regalo para mi mamá y quedó feliz. Presentación impecable.", author: "Jorge T." }
];

let cart = [];
let testimonialIndex = 0;

// ---------- RENDER DE PRODUCTOS ----------
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const mainFlavors = PRODUCTS.slice(0, 6);
  grid.innerHTML = mainFlavors.map(p => `
    <article class="product-card" data-id="${p.id}" style="cursor: pointer;">
      <div class="product-card__img-container">
        <img src="assets/box-${p.id}.png" alt="Empaque de Chocolate Misk'i Cacao sabor ${p.name}" class="product-card__img product-card__img--box" loading="lazy">
        <img src="assets/bar-${p.id}.png" alt="Tableta abierta de Chocolate Misk'i Cacao sabor ${p.name}" class="product-card__img product-card__img--bar" loading="lazy">
      </div>
      <div class="product-card__body">
        <h3>${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <span class="product-card__price">S/ ${p.price.toFixed(2)}</span>
          <button class="btn btn--primary btn--sm" data-add-cart data-id="${p.id}">Agregar al carrito</button>
        </div>
      </div>
    </article>
  `).join("");
}

// ---------- TESTIMONIOS: CARRUSEL ----------
function renderTestimonials() {
  const track = document.getElementById("testimonialsTrack");
  const visible = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length]
  ];
  track.innerHTML = visible.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-card__stars">${"★".repeat(t.stars)}</div>
      <p>"${t.text}"</p>
      <span>- ${t.author}</span>
    </div>
  `).join("");
}

function initTestimonials() {
  renderTestimonials();
  document.getElementById("testiPrev").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderTestimonials();
  });
  document.getElementById("testiNext").addEventListener("click", () => {
    testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
    renderTestimonials();
  });
}

// ---------- FUNCIONES DE CARRITO ----------
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function addToCart(id) {
  const product = getProductById(id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }

  updateCartUI();
  showToast(`"${product.name}" se agregó a tu carrito`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  document.getElementById("cartCount").textContent = totalQty;
  document.getElementById("cartTotal").textContent = `S/ ${totalPrice.toFixed(2)}`;

  const itemsContainer = document.getElementById("cartItems");

  if (cart.length === 0) {
    itemsContainer.innerHTML = `<p class="cart-panel__empty">Tu carrito está vacío. Elige tu sabor ideal <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: -2px; margin-left: 4px; width: 1.1em; height: 1.1em; color: var(--gold-dark);"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line><line x1="15" y1="3" x2="15" y2="21"></line><line x1="3" y1="9" x2="21" y2="9"></line><line x1="3" y1="15" x2="21" y2="15"></line></svg></p>`;
    return;
  }

  itemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item__info">
        <h4>${item.name}</h4>
        <span>${item.qty} x S/ ${item.price.toFixed(2)}</span>
      </div>
      <button class="cart-item__remove" data-remove="${item.id}" aria-label="Quitar producto">✕</button>
    </div>
  `).join("");
}

// ---------- TOAST DE CONFIRMACIÓN ----------
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}

// ---------- PANEL DE CARRITO (abrir/cerrar) ----------
function openCart() {
  document.getElementById("cartPanel").classList.add("active");
  document.getElementById("cartOverlay").classList.add("active");
}
function closeCart() {
  document.getElementById("cartPanel").classList.remove("active");
  document.getElementById("cartOverlay").classList.remove("active");
}

// ---------- MODAL INFORMATIVO (Packs / Club) ----------
function openModal(id) {
  const modal = document.getElementById("infoModal");
  const body = document.getElementById("modalBody");
  if (!modal || !body) return;

  if (id === "pack-seleccion") {
    body.innerHTML = `
      <img src="assets/pack-seleccion.png" class="modal-pack-img" alt="Pack Selección Cusco">
      <div class="modal-icon-container">
        <svg class="icon-svg icon-svg--xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 12v10H4V12"></path>
          <path d="M2 7h20v5H2z"></path>
          <path d="M12 22V7"></path>
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
        </svg>
      </div>
      <h3>Pack Selección Cusco</h3>
      <p>Estuche de lujo con una selección curada de 3 tabletas clásicas rellenas de frutas del Cusco...</p>
      <ul>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>3 tabletas seleccionadas</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Folleto explicativo del origen</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Estuche rígido premium</span>
        </li>
      </ul>
      <div class="modal-price">S/ 59.00</div>
      <button class="btn btn--primary" data-modal-add-cart data-id="pack-seleccion">Agregar al carrito</button>
    `;
  } else if (id === "pack-reserva") {
    body.innerHTML = `
      <img src="assets/pack-reserva.png" class="modal-pack-img" alt="Pack Gran Reserva Cusco">
      <div class="modal-icon-container">
        <svg class="icon-svg icon-svg--xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 12v10H4V12"></path>
          <path d="M2 7h20v5H2z"></path>
          <path d="M12 22V7"></path>
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
        </svg>
      </div>
      <h3>Pack Gran Reserva Cusco</h3>
      <p>La caja de regalo definitiva para los amantes del chocolate. Incluye nuestras variedades más selectas...</p>
      <ul>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>4 tabletas premium</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Folleto con historia de agricultores</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Maridaje especial sugerido</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Estuche exclusivo con grabado en oro</span>
        </li>
      </ul>
      <div class="modal-price">S/ 79.00</div>
      <button class="btn btn--primary" data-modal-add-cart data-id="pack-reserva">Agregar al carrito</button>
    `;
  } else if (id === "club") {
    body.innerHTML = `
      <div class="modal-icon-container">
        <svg class="icon-svg icon-svg--xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
        </svg>
      </div>
      <h3>Suscripción Misk'i Club Cusco</h3>
      <p>Forma parte del club exclusivo de amantes del cacao fino de aroma. Cada mes, descubre nuevos horizontes sensoriales con chocolates seleccionados directo a tu puerta.</p>
      <ul>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Una caja mensual con 3 tabletas exclusivas (incluyendo sabores de edición limitada no disponibles en tienda).</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Recetario mensual impreso en papel de fibra de cacao con maridajes sugeridos.</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Acceso exclusivo a catas virtuales guiadas por nuestros maestros chocolateros.</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Puntos dobles en todas tus compras y reseñas en la web.</span>
        </li>
        <li>
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:1.1rem; height:1.1rem;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>Envío gratuito a nivel nacional en todos tus pedidos mensuales.</span>
        </li>
      </ul>
      <div class="modal-price">Precio: S/ 69.00 al mes</div>
      <button class="btn btn--primary" data-modal-add-cart data-id="club">Suscribirme al Club</button>
    `;
  } else {
    // Handle case where id belongs to one of the 6 chocolates
    const chocolates = ["lucuma", "maracuya", "aguaymanto", "camucamu", "chirimoya", "sauco"];
    if (chocolates.includes(id)) {
      const prod = getProductById(id);
      if (prod) {
        body.innerHTML = `
          <div class="modal-product-grid">
            <div class="modal-product-images">
              <img src="assets/box-${prod.id}.png" alt="Empaque de Chocolate ${prod.name}" class="modal-prod-img modal-prod-img--box">
              <img src="assets/bar-${prod.id}.png" alt="Tableta abierta de Chocolate ${prod.name}" class="modal-prod-img modal-prod-img--bar">
            </div>
            <div class="modal-product-info">
              <h3>Chocolate Relleno de ${prod.name}</h3>
              <p class="modal-product-percentage">60% Cacao Nativo de Cusco | Relleno Concentrado 100% Natural</p>
              <p class="modal-product-description">${prod.desc} Elaborado de grano a barra (Bean to Bar) con cacao fino de aroma seleccionado de Cusco e inyectado con una fina y cremosa infusión frutal.</p>
              <div class="modal-product-meta">
                <span><strong>Peso:</strong> 70 g</span>
                <span><strong>Origen del Cacao:</strong> Cusco, Perú</span>
              </div>
              <div class="modal-product-ingredients">
                <strong>Ingredientes:</strong> Licor de cacao cusqueño, manteca de cacao, azúcar de caña orgánica, pulpa concentrada de ${prod.name}, lecitina de girasol, esencia natural de vainilla.
              </div>
              <div class="modal-price">S/ ${prod.price.toFixed(2)}</div>
              <button class="btn btn--primary" data-modal-add-cart data-id="${prod.id}">Agregar al carrito</button>
            </div>
          </div>
        `;
      }
    }
  }

  modal.removeAttribute("hidden");
}

function closeModal() {
  const modal = document.getElementById("infoModal");
  if (modal) {
    modal.setAttribute("hidden", "");
  }
}

// ---------- QUIZ RECOMENDADOR (personalización estilo IA) ----------
function initQuiz() {
  const startBtn = document.getElementById("quizStartBtn");
  const card = document.getElementById("quizCard");
  const resultBox = document.getElementById("quizResult");
  const resultName = document.getElementById("quizResultName");
  const resultDesc = document.getElementById("quizResultDesc");
  const addBtn = document.getElementById("quizAddToCart");
  const retryBtn = document.getElementById("quizRetry");

  let step1Value = null;
  let step2Value = null;
  let step3Value = null;
  let currentProductId = null;

  function showStep(stepNum) {
    // Hide results
    resultBox.hidden = true;
    
    // Hide all step panes and remove classes
    document.querySelectorAll(".quiz__step-pane").forEach(pane => {
      pane.classList.remove("active", "show");
      pane.style.display = "none";
    });

    if (stepNum === "result") {
      calculateRecommendation();
      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      const targetPane = document.getElementById(`quizStep${stepNum}`);
      if (targetPane) {
        targetPane.style.display = "block";
        // Force reflow
        targetPane.offsetHeight;
        targetPane.classList.add("active");
        setTimeout(() => {
          targetPane.classList.add("show");
        }, 10);
      }
    }
  }

  function calculateRecommendation() {
    let recId = "";
    let recText = "";

    if (step3Value === "regalo") {
      recId = "pack-seleccion";
      recText = "¡La elección perfecta para compartir! El Pack Selección Cusco ofrece una elegante selección de nuestras mejores tabletas de chocolate de Cusco.";
    } else if (step3Value === "suscripcion") {
      recId = "club";
      recText = "¡Únete a la experiencia completa! Con la Suscripción Misk'i Club recibirás chocolate seleccionado de Cusco cada mes directo a tu puerta, con beneficios exclusivos.";
    } else {
      // personal
      if (step2Value === "citrico") {
        if (step1Value === "intenso") {
          recId = "camucamu";
          recText = "Como buscas un chocolate negro intenso y sabores cítricos frescos, te recomendamos nuestra tableta de Camu Camu de Cusco: un contraste potente y ácido espectacular.";
        } else {
          recId = "maracuya";
          recText = "Con tu preferencia por el cacao de Cusco y la frescura cítrica, la tableta de Maracuyá de Cusco es perfecta: el balance ideal entre acidez y dulzura.";
        }
      } else if (step2Value === "dulce") {
        if (step1Value === "suave") {
          recId = "chirimoya";
          recText = "Un chocolate blanco dulce y suave se complementa perfectamente con el relleno delicado de Chirimoya de Cusco. Una experiencia celestial.";
        } else {
          recId = "lucuma";
          recText = "Como prefieres la cremosidad y un sabor dulce, la Lúcuma de Cusco es tu tableta ideal: un relleno suave con el sabor frutal más querido de nuestra tierra.";
        }
      } else {
        // exotico
        if (step1Value === "intenso") {
          recId = "aguaymanto";
          recText = "Para los amantes del chocolate negro intenso con notas exóticas, el Aguaymanto de Cusco es insuperable: un toque agridulce y silvestre único.";
        } else {
          recId = "sauco";
          recText = "Con chocolate cremoso y notas exóticas, te encantará la tableta de Sauco de Cusco: un relleno de bayas andinas y crujientes castañas.";
        }
      }
    }

    const product = getProductById(recId);
    if (product) {
      currentProductId = product.id;
      resultName.textContent = product.name;
      resultDesc.textContent = recText;
    }
  }

  startBtn.addEventListener("click", () => {
    card.hidden = false;
    step1Value = null;
    step2Value = null;
    step3Value = null;
    currentProductId = null;
    showStep(1);
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Bind click event to options
  document.querySelectorAll(".quiz__option").forEach(btn => {
    btn.addEventListener("click", () => {
      const step = parseInt(btn.dataset.step);
      const value = btn.dataset.value;

      if (step === 1) {
        step1Value = value;
        showStep(2);
      } else if (step === 2) {
        step2Value = value;
        showStep(3);
      } else if (step === 3) {
        step3Value = value;
        showStep("result");
      }
    });
  });

  addBtn.addEventListener("click", () => {
    if (currentProductId) addToCart(currentProductId);
  });

  retryBtn.addEventListener("click", () => {
    step1Value = null;
    step2Value = null;
    step3Value = null;
    currentProductId = null;
    showStep(1);
  });
}

// ---------- MENÚ MÓVIL ----------
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  nav.querySelectorAll(".nav__link").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("active"));
  });
}

// ---------- NEWSLETTER (simulado) ----------
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const msg = document.getElementById("newsletterMsg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    msg.textContent = "¡Gracias! Te enviaremos promociones exclusivas de Misk'i Cacao.";
    form.reset();
    setTimeout(() => { msg.textContent = ""; }, 5000);
  });
}

// ---------- EVENTOS GLOBALES (delegación) ----------
function initGlobalEvents() {
  document.addEventListener("click", (e) => {
    // 1. Handle data-modal-add-cart clicks inside the modal first
    const modalAddBtn = e.target.closest("[data-modal-add-cart]");
    if (modalAddBtn) {
      addToCart(modalAddBtn.dataset.id);
      closeModal();
      openCart(); // Show the cart
      return;
    }

    // 2. Click on [data-id="pack-seleccion"] should trigger openModal("pack-seleccion")
    const packSeleccionBtn = e.target.closest("[data-id='pack-seleccion']");
    if (packSeleccionBtn) {
      openModal("pack-seleccion");
      return;
    }

    // 3. Click on [data-id="pack-reserva"] should trigger openModal("pack-reserva")
    const packReservaBtn = e.target.closest("[data-id='pack-reserva']");
    if (packReservaBtn) {
      openModal("pack-reserva");
      return;
    }

    // 4. Club section button click
    const clubBtn = e.target.closest(".club [data-id='club']");
    if (clubBtn) {
      openModal("club");
      return;
    }

    // 5. Clicks on .product-card
    const productCard = e.target.closest(".product-card");
    if (productCard) {
      const addBtn = e.target.closest("[data-add-cart]");
      if (addBtn) {
        addToCart(addBtn.dataset.id);
      } else {
        e.preventDefault();
        openModal(productCard.dataset.id);
      }
      return;
    }

    // 6. Direct buy buttons (if any are outside product-card)
    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.dataset.id);
      return;
    }

    // 7. Remove buttons
    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.remove);
      return;
    }
  });

  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);

  // Close modal on close button or backdrop click
  const infoModal = document.getElementById("infoModal");
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal || e.target.closest("#modalCloseBtn")) {
        closeModal();
      }
    });
  }

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Tu carrito está vacío");
      return;
    }
    showToast("Compra simulada: ¡gracias por elegir Misk'i Cacao!");
    cart = [];
    updateCartUI();
    closeCart();
  });
}

// ---------- ANIMACIONES AL HACER SCROLL (IntersectionObserver) ----------
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal');
  
  // Si el navegador no soporta IntersectionObserver, mostrar todo de inmediato
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  elements.forEach(el => observer.observe(el));
}

// ---------- BRAND STORYTELLING: SLIDER ----------
function initStorySlider() {
  const slides = document.querySelectorAll(".story__slide");
  const dots = document.querySelectorAll(".story__slider-dot");
  const prevBtn = document.querySelector(".story__slider-arrow--prev");
  const nextBtn = document.querySelector(".story__slider-arrow--next");
  
  if (!slides.length) return;

  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides[currentSlide].classList.remove("active");
    if (dots[currentSlide]) dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    if (dots[currentSlide]) dots[currentSlide].classList.add("active");
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoAdvance() {
    stopAutoAdvance();
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoAdvance() {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      prevSlide();
      startAutoAdvance();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      nextSlide();
      startAutoAdvance();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      showSlide(idx);
      startAutoAdvance();
    });
  });

  startAutoAdvance();
}

// ---------- BLOG: MOSTRAR MÁS / MOSTRAR MENOS ----------
function initBlogToggle() {
  const toggleBtn = document.getElementById("blogToggleBtn");
  const extraCards = document.querySelectorAll(".blog-card--extra");
  
  if (!toggleBtn || !extraCards.length) return;

  toggleBtn.addEventListener("click", () => {
    const isShowing = extraCards[0].classList.contains("show");
    
    extraCards.forEach(card => {
      card.classList.toggle("show");
    });

    if (isShowing) {
      toggleBtn.textContent = "Ver más";
      const blogSection = document.getElementById("blog");
      if (blogSection) {
        blogSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      toggleBtn.textContent = "Ver menos";
    }
  });
}

// ---------- INICIALIZACIÓN ----------
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initTestimonials();
  initQuiz();
  initStorySlider();
  initMobileMenu();
  initNewsletter();
  initGlobalEvents();
  initScrollAnimations();
  initBlogToggle();
});
