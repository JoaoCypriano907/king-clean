/* =====================================================================
   KING CLEAN — Higienização Profissional
   Interactive Budget Calculator, WhatsApp Quote Sender & Responsive UI
   ===================================================================== */

// ⚙️ CONFIGURAÇÃO RÁPIDA: Substitua pelo número oficial de WhatsApp da KING CLEAN
// Formato internacional: DDI (55) + DDD + Número (somente dígitos)
const WHATSAPP_NUMBER = "5521999047567";
const WHATSAPP_SUPPORT_MESSAGE = "Olá! Gostaria de falar com o suporte da KING CLEAN.";

// Desconto automático de combo
const COMBO_MIN_TOTAL = 300;
const COMBO_MIN_QTY = 2;
const COMBO_DISCOUNT_RATE = 0.10; // 10% OFF

// Catálogo completo de serviços com valores de referência (R$)
const SERVICES_CATALOG = [
  // Sofás
  { id: "sofa-2l", category: "sofas", categoryLabel: "Sofá", name: "Sofá 2 Lugares", desc: "Higienização completa em tecido comum ou suede.", price: 180 },
  { id: "sofa-3l", category: "sofas", categoryLabel: "Sofá", name: "Sofá 3 Lugares", desc: "Limpeza profunda de assentos, encostos e braços.", price: 230 },
  { id: "sofa-retratil", category: "sofas", categoryLabel: "Sofá", name: "Sofá Retrátil / Reclinável", desc: "Módulos abertos e fechados com extração de alta sucção.", price: 290 },
  { id: "sofa-canto", category: "sofas", categoryLabel: "Sofá", name: "Sofá em L / Canto (Grande)", desc: "Até 6 lugares incluindo chaise e almofadas soltas.", price: 340 },

  // Cadeiras
  { id: "cadeira-simples", category: "cadeiras", categoryLabel: "Cadeira", name: "Cadeira de Jantar (Assento)", desc: "Valor por unidade — higienização delicada.", price: 35 },
  { id: "cadeira-encosto", category: "cadeiras", categoryLabel: "Cadeira", name: "Cadeira Estofada (Assento + Encosto)", desc: "Valor por unidade — ideal para veludo e linho.", price: 45 },
  { id: "cadeira-escritorio", category: "cadeiras", categoryLabel: "Cadeira", name: "Cadeira de Escritório / Gamer", desc: "Limpeza de estofamento e braços.", price: 50 },
  { id: "cadeira-kit6", category: "cadeiras", categoryLabel: "Cadeira", name: "Combo 6 Cadeiras de Jantar", desc: "Pacote promocional para conjunto completo.", price: 195 },

  // Colchões
  { id: "colchao-solteiro", category: "colchoes", categoryLabel: "Colchão", name: "Colchão Solteiro (2 lados)", desc: "Sanitização antialérgica contra ácaros e bactérias.", price: 160 },
  { id: "colchao-casal", category: "colchoes", categoryLabel: "Colchão", name: "Colchão Casal Padrão (2 lados)", desc: "Remoção de manchas leves, suor e odores.", price: 210 },
  { id: "colchao-queen", category: "colchoes", categoryLabel: "Colchão", name: "Colchão Queen Size (2 lados)", desc: "Tratamento profundo e secagem acelerada.", price: 240 },
  { id: "colchao-king", category: "colchoes", categoryLabel: "Colchão", name: "Colchão King Size (2 lados)", desc: "Higienização completa de face superior, inferior e laterais.", price: 280 },

  // Bancos de Automóveis
  { id: "auto-sedan", category: "automotivo", categoryLabel: "Automotivo", name: "Bancos Carro Hatch / Sedan (Tecido)", desc: "Extração profunda dos 5 lugares.", price: 220 },
  { id: "auto-suv", category: "automotivo", categoryLabel: "Automotivo", name: "Bancos SUV / Caminhonete", desc: "Higienização completa de veículos maiores.", price: 270 },
  { id: "auto-couro", category: "automotivo", categoryLabel: "Automotivo", name: "Bancos de Couro (Limpeza + Hidratação)", desc: "Revitaliza, evita ressecamento e devolve toque macio.", price: 310 },
  { id: "auto-completa", category: "automotivo", categoryLabel: "Automotivo", name: "Higienização Interna Completa", desc: "Bancos, carpete, portas e teto.", price: 380 },

  // Poltronas
  { id: "poltrona-decor", category: "poltronas", categoryLabel: "Poltrona", name: "Poltrona Decorativa / Amamentação", desc: "Cuidado suave para tecidos nobres.", price: 100 },
  { id: "poltrona-reclinavel", category: "poltronas", categoryLabel: "Poltrona", name: "Poltrona Reclinável / do Papai", desc: "Extração completa de assentos, braços e apoio.", price: 140 },
  { id: "puff-padrao", category: "poltronas", categoryLabel: "Poltrona", name: "Puff Médio / Grande", desc: "Complemento perfeito para o combo da sala.", price: 65 },

  // Camas & Cabeceiras
  { id: "cama-box-solteiro", category: "camas", categoryLabel: "Cama", name: "Base Box Solteiro", desc: "Higienização das laterais e tampo estofado.", price: 110 },
  { id: "cama-box-casal", category: "camas", categoryLabel: "Cama", name: "Base Box Casal / Queen", desc: "Limpeza profunda de base box ou baú.", price: 140 },
  { id: "cama-box-king", category: "camas", categoryLabel: "Cama", name: "Base Box King Size", desc: "Higienização completa da estrutura bipartida.", price: 170 },
  { id: "cama-cabeceira", category: "camas", categoryLabel: "Cama", name: "Cabeceira Estofada", desc: "Linho, veludo, suede ou capitonê (casal/queen/king).", price: 130 }
];

// Estado da aplicação
const state = {
  filter: "todos",
  cart: {}, // { serviceId: quantity }
  impermeabilizacao: false,
  odorPet: false
};

// Utilitário de moeda BRL
const formatBRL = (value) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

// Toast helper
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// Renderiza o catálogo filtrado
function renderCatalog() {
  const listEl = document.getElementById("catalogList");
  if (!listEl) return;

  const filtered =
    state.filter === "todos"
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((item) => item.category === state.filter);

  listEl.innerHTML = filtered
    .map((item) => {
      const qty = state.cart[item.id] || 0;
      return `
        <div class="catalog-item ${qty > 0 ? "selected" : ""}" data-id="${item.id}">
          <div class="catalog-item-info">
            <div class="catalog-item-top">
              <span class="catalog-item-cat">${item.categoryLabel}</span>
              <h4>${item.name}</h4>
            </div>
            <p>${item.desc}</p>
          </div>
          <div class="catalog-item-right">
            <span class="catalog-price">${formatBRL(item.price)}</span>
            <div class="qty-control" aria-label="Quantidade de ${item.name}">
              <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Remover 1 ${item.name}" ${qty === 0 ? "disabled" : ""}>−</button>
              <span class="qty-val">${qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Adicionar 1 ${item.name}">+</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// Calcula totais do orçamento
function calculateTotals() {
  let subtotal = 0;
  let totalQty = 0;
  const selectedItems = [];

  for (const item of SERVICES_CATALOG) {
    const qty = state.cart[item.id] || 0;
    if (qty > 0) {
      const lineTotal = item.price * qty;
      subtotal += lineTotal;
      totalQty += qty;
      selectedItems.push({ ...item, qty, lineTotal });
    }
  }

  let addonsTotal = 0;
  if (subtotal > 0) {
    if (state.impermeabilizacao) addonsTotal += subtotal * 0.6;
    if (state.odorPet) addonsTotal += 50;
  }

  const eligibleForDiscount = subtotal >= COMBO_MIN_TOTAL && totalQty >= COMBO_MIN_QTY;
  const discount = eligibleForDiscount ? (subtotal + addonsTotal) * COMBO_DISCOUNT_RATE : 0;
  const grandTotal = subtotal + addonsTotal - discount;

  return {
    selectedItems,
    totalQty,
    subtotal,
    addonsTotal,
    discount,
    eligibleForDiscount,
    grandTotal
  };
}

// Atualiza o painel de resumo e a barra fixa mobile
function renderSummary() {
  const {
    selectedItems,
    totalQty,
    subtotal,
    addonsTotal,
    discount,
    eligibleForDiscount,
    grandTotal
  } = calculateTotals();

  const summaryItemsEl = document.getElementById("summaryItems");
  const summarySubtitleEl = document.getElementById("summarySubtitle");
  const subtotalEl = document.getElementById("subtotalValue");
  const addonRowEl = document.getElementById("addonRow");
  const addonValueEl = document.getElementById("addonValue");
  const discountRowEl = document.getElementById("discountRow");
  const discountValueEl = document.getElementById("discountValue");
  const grandTotalEl = document.getElementById("grandTotalValue");
  const comboTextEl = document.getElementById("comboText");
  const progressFillEl = document.getElementById("progressFill");
  const stickyBar = document.getElementById("mobileStickyBar");
  const stickyCount = document.getElementById("stickyCount");
  const stickyTotal = document.getElementById("stickyTotal");

  if (selectedItems.length === 0) {
    summarySubtitleEl.textContent = "Selecione os itens ao lado";
    summaryItemsEl.innerHTML = `
      <div class="empty-state">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        <p>Nenhum item selecionado ainda.<br />Use os botões <strong>+</strong> para calcular na hora.</p>
      </div>
    `;
  } else {
    summarySubtitleEl.textContent = `${totalQty} ${totalQty === 1 ? "item selecionado" : "itens selecionados"}`;
    summaryItemsEl.innerHTML = selectedItems
      .map(
        (item) => `
          <div class="summary-line">
            <span class="summary-line-name"><span>${item.qty}x</span> ${item.name}</span>
            <span class="summary-line-price">${formatBRL(item.lineTotal)}</span>
          </div>
        `
      )
      .join("");
  }

  // Barra de progresso do desconto combo
  const pct = Math.min(100, Math.round((subtotal / COMBO_MIN_TOTAL) * 100));
  progressFillEl.style.width = `${pct}%`;

  if (eligibleForDiscount) {
    comboTextEl.innerHTML = `Parabéns! <strong>10% de desconto combo</strong> aplicado automaticamente.`;
  } else if (subtotal >= COMBO_MIN_TOTAL && totalQty < COMBO_MIN_QTY) {
    comboTextEl.innerHTML = `Adicione mais <strong>1 item</strong> para liberar <strong>10% OFF</strong>!`;
  } else {
    const missing = Math.max(0, COMBO_MIN_TOTAL - subtotal);
    comboTextEl.innerHTML = `Faltam <strong>${formatBRL(missing)}</strong> (em 2+ itens) para ganhar <strong>10% OFF</strong>`;
  }

  subtotalEl.textContent = formatBRL(subtotal);

  addonRowEl.hidden = addonsTotal === 0;
  addonValueEl.textContent = formatBRL(addonsTotal);

  discountRowEl.hidden = discount === 0;
  discountValueEl.textContent = `- ${formatBRL(discount)}`;

  grandTotalEl.textContent = formatBRL(grandTotal);

  // Barra fixa mobile
  if (stickyBar) {
    if (totalQty > 0) {
      stickyBar.hidden = false;
      document.body.classList.add("has-sticky-bar");
      stickyCount.textContent = `${totalQty} ${totalQty === 1 ? "item no orçamento" : "itens no orçamento"}`;
      stickyTotal.textContent = formatBRL(grandTotal);
    } else {
      stickyBar.hidden = true;
      document.body.classList.remove("has-sticky-bar");
    }
  }
}

// Altera quantidade
function updateQuantity(serviceId, delta) {
  const current = state.cart[serviceId] || 0;
  const next = Math.max(0, Math.min(20, current + delta));
  if (next === 0) {
    delete state.cart[serviceId];
  } else {
    state.cart[serviceId] = next;
  }
  renderCatalog();
  renderSummary();
}

// Monta a mensagem formatada para WhatsApp / Área de transferência
function buildQuoteMessage() {
  const {
    selectedItems,
    subtotal,
    addonsTotal,
    discount,
    grandTotal
  } = calculateTotals();

  const name = document.getElementById("clientName")?.value.trim();
  const phone = document.getElementById("clientPhone")?.value.trim();
  const neighborhood = document.getElementById("clientNeighborhood")?.value.trim();
  const notes = document.getElementById("clientNotes")?.value.trim();

  const lines = [
    "👑 *ORÇAMENTO — KING CLEAN*",
    "_Higienização Profissional • Excelência em cada detalhe._",
    ""
  ];

  if (name) lines.push(`*Cliente:* ${name}`);
  if (phone) lines.push(`*WhatsApp:* ${phone}`);
  if (neighborhood) lines.push(`*Bairro/Cidade:* ${neighborhood}`);
  if (name || phone || neighborhood) lines.push("");

  if (selectedItems.length > 0) {
    lines.push("*Serviços selecionados:*");
    selectedItems.forEach((item) => {
      lines.push(`• ${item.qty}x ${item.name} — ${formatBRL(item.lineTotal)}`);
    });

    if (state.impermeabilizacao) lines.push("• + Impermeabilização Protetora (+60%)");
    if (state.odorPet) lines.push("• + Neutralizador Enzimático (Odor Pet) — R$ 50,00");

    lines.push("");
    lines.push(`Subtotal: ${formatBRL(subtotal)}`);
    if (addonsTotal > 0) lines.push(`Adicionais: ${formatBRL(addonsTotal)}`);
    if (discount > 0) lines.push(`Desconto Combo (10%): -${formatBRL(discount)}`);
    lines.push(`*Total estimado: ${formatBRL(grandTotal)}*`);
  } else {
    lines.push("Gostaria de solicitar um orçamento de higienização profissional!");
  }

  if (notes) {
    lines.push("");
    lines.push(`*Observações:* ${notes}`);
  }

  lines.push("");
  lines.push("_Aguardo confirmação de disponibilidade e valor final._");

  return lines.join("\n");
}

// Máscara simples para telefone brasileiro
function maskPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

// Abre o WhatsApp com mensagem pré-preenchida
function openWhatsApp(customMessage) {
  const message = customMessage || buildQuoteMessage();
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  // Atualiza ano no rodapé
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Render inicial do orçamento
  renderCatalog();
  renderSummary();

  // Clique nos filtros de categoria
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderCatalog();
    });
  });

  // Delegação de clique nos botões +/- do catálogo
  const catalogList = document.getElementById("catalogList");
  catalogList?.addEventListener("click", (e) => {
    const btn = e.target.closest(".qty-btn");
    if (!btn) return;
    const id = btn.dataset.id;
    const delta = btn.dataset.action === "inc" ? 1 : -1;
    updateQuantity(id, delta);
  });

  // Botões rápidos nos 6 cards de serviços ("Incluir no Orçamento")
  document.querySelectorAll("[data-quick-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.quickAdd;
      const item = SERVICES_CATALOG.find((s) => s.id === id);
      if (!item) return;

      // Reseta filtro para mostrar a categoria correspondente
      state.filter = item.category;
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b.dataset.filter === item.category;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      updateQuantity(id, 1);
      showToast(`${item.name} adicionado ao orçamento!`);

      document.getElementById("orcamento")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Extras opcionais
  document.getElementById("addonImpermeabilizacao")?.addEventListener("change", (e) => {
    state.impermeabilizacao = e.target.checked;
    renderSummary();
  });

  document.getElementById("addonOdorPet")?.addEventListener("change", (e) => {
    state.odorPet = e.target.checked;
    renderSummary();
  });

  // Limpar orçamento
  document.getElementById("clearQuote")?.addEventListener("click", () => {
    state.cart = {};
    state.impermeabilizacao = false;
    state.odorPet = false;
    const imp = document.getElementById("addonImpermeabilizacao");
    const pet = document.getElementById("addonOdorPet");
    if (imp) imp.checked = false;
    if (pet) pet.checked = false;
    renderCatalog();
    renderSummary();
    showToast("Orçamento limpo.");
  });

  // Máscara no campo WhatsApp
  const phoneInput = document.getElementById("clientPhone");
  phoneInput?.addEventListener("input", (e) => {
    e.target.value = maskPhone(e.target.value);
  });

  // Envio do formulário pelo WhatsApp
  document.getElementById("quoteForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const { totalQty } = calculateTotals();
    if (totalQty === 0) {
      showToast("Selecione pelo menos 1 item antes de enviar!");
      document.getElementById("catalogList")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    openWhatsApp();
    showToast("Abrindo seu orçamento no WhatsApp...");
  });

  // Copiar resumo do orçamento
  document.getElementById("copyQuoteBtn")?.addEventListener("click", async () => {
    const text = buildQuoteMessage().replace(/\*/g, "").replace(/_/g, "");
    try {
      await navigator.clipboard.writeText(text);
      showToast("Resumo do orçamento copiado!");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      showToast("Resumo do orçamento copiado!");
    }
  });

  // Botão flutuante WhatsApp (Suporte direto)
  // Agora é um link direto <a> para https://wa.me/5521999047567 no HTML; mantém fallback se houver botão JS
  document.getElementById("whatsappFab")?.addEventListener("click", (e) => {
    if (e.currentTarget.tagName !== "A") {
      openWhatsApp(WHATSAPP_SUPPORT_MESSAGE);
    }
  });

  // Navbar sticky ao rolar + destaque de seção ativa
  const header = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const sections = ["inicio", "servicos", "sobre", "orcamento", "trabalhos"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 36);
    }

    const scrollPos = window.scrollY + 140;
    let currentId = "inicio";
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menu mobile toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function setMenuOpen(open) {
    menuToggle?.classList.toggle("open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    mobileNav?.classList.toggle("open", open);
    mobileNav?.setAttribute("aria-hidden", String(!open));
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileNav?.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  document.querySelectorAll(".mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Animação suave ao rolar (IntersectionObserver)
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  // Contadores animados dos diferenciais (+1.500, 99,9%, 10% OFF)
  // Reanima toda vez que o usuário entra na seção de informações (#sobre)
  const counters = document.querySelectorAll(".counter[data-target]");
  const counterRafs = new Map();

  const formatCounterVal = (el, val) => {
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const usePtBr = el.dataset.format === "pt-BR";
    const formatted = usePtBr
      ? val.toLocaleString("pt-BR", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        })
      : decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toString();
    return `${prefix}${formatted}${suffix}`;
  };

  const stopCounter = (el) => {
    const rafId = counterRafs.get(el);
    if (rafId) {
      cancelAnimationFrame(rafId);
      counterRafs.delete(el);
    }
  };

  const resetCounter = (el) => {
    stopCounter(el);
    el.textContent = formatCounterVal(el, 0);
    el.classList.remove("is-popping");
    el.closest(".stat-pill")?.classList.remove("is-counting");
  };

  const animateCounter = (el) => {
    stopCounter(el);
    const target = parseFloat(el.dataset.target || "0");
    const duration = target >= 1000 ? 1800 : target >= 50 ? 1500 : 1100;
    const startTime = performance.now();
    const pill = el.closest(".stat-pill");

    el.classList.remove("is-popping");
    pill?.classList.remove("is-counting");
    void el.offsetWidth; // reinicia animação CSS
    pill?.classList.add("is-counting");

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease-out quartic para chegada suave e precisa no número final
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;
      el.textContent = formatCounterVal(el, progress < 1 ? current : target);

      if (progress < 1) {
        counterRafs.set(el, requestAnimationFrame(tick));
      } else {
        counterRafs.delete(el);
        pill?.classList.remove("is-counting");
        el.classList.add("is-popping");
      }
    };

    counterRafs.set(el, requestAnimationFrame(tick));
  };

  const replayCounters = () => {
    counters.forEach((el) => animateCounter(el));
  };

  if (counters.length > 0) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && "IntersectionObserver" in window) {
      const statsContainer = document.querySelector(".expertise-stats");
      let statsVisible = false;

      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !statsVisible) {
              statsVisible = true;
              replayCounters();
            } else if (!entry.isIntersecting && statsVisible) {
              statsVisible = false;
              counters.forEach((el) => resetCounter(el));
            }
          });
        },
        { threshold: 0.25 }
      );

      if (statsContainer) {
        counterObserver.observe(statsContainer);

        // Se o usuário já estiver vendo os números e clicar novamente em "Sobre Nós"
        document.querySelectorAll('a[href="#sobre"]').forEach((link) => {
          link.addEventListener("click", () => {
            if (statsVisible) {
              replayCounters();
            }
          });
        });
      }
    }
  }

  // Carrossel mobile de avaliações de clientes
  const reviewsTrack = document.getElementById("reviewsTrack");
  const reviewsDotsWrap = document.getElementById("reviewsDots");
  const reviewsPrevBtn = document.getElementById("reviewsPrev");
  const reviewsNextBtn = document.getElementById("reviewsNext");

  if (reviewsTrack && reviewsDotsWrap) {
    const reviewCards = Array.from(reviewsTrack.querySelectorAll(".review-card"));
    const mobileMq = window.matchMedia("(max-width: 720px)");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeIndex = 0;
    let scrollRaf = null;
    let autoplayTimer = null;

    // Gera os indicadores (bolinhas)
    const dots = reviewCards.map((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `carousel-dot${idx === 0 ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", `Ir para avaliação ${idx + 1}`);
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.addEventListener("click", () => {
        goToSlide(idx);
        restartAutoplay();
      });
      reviewsDotsWrap.appendChild(btn);
      return btn;
    });

    function updateCarouselUI(idx) {
      activeIndex = idx;
      dots.forEach((dot, i) => {
        const isActive = i === idx;
        dot.classList.toggle("active", isActive);
        dot.setAttribute("aria-selected", String(isActive));
      });
      if (reviewsPrevBtn) reviewsPrevBtn.disabled = idx === 0;
      if (reviewsNextBtn) reviewsNextBtn.disabled = idx === reviewCards.length - 1;
    }

    function getSlideLeft(idx) {
      const first = reviewCards[0];
      const target = reviewCards[idx];
      if (!first || !target) return 0;
      return target.offsetLeft - first.offsetLeft;
    }

    function goToSlide(idx) {
      const clamped = Math.max(0, Math.min(reviewCards.length - 1, idx));
      reviewsTrack.scrollTo({
        left: getSlideLeft(clamped),
        behavior: prefersReduced ? "auto" : "smooth"
      });
      updateCarouselUI(clamped);
    }

    function syncActiveFromScroll() {
      if (!mobileMq.matches || reviewCards.length === 0) return;
      const scrollLeft = reviewsTrack.scrollLeft;
      let closestIdx = 0;
      let closestDist = Infinity;
      reviewCards.forEach((_, idx) => {
        const dist = Math.abs(getSlideLeft(idx) - scrollLeft);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      if (closestIdx !== activeIndex) {
        updateCarouselUI(closestIdx);
      }
    }

    reviewsTrack.addEventListener(
      "scroll",
      () => {
        if (scrollRaf) return;
        scrollRaf = requestAnimationFrame(() => {
          syncActiveFromScroll();
          scrollRaf = null;
        });
      },
      { passive: true }
    );

    reviewsPrevBtn?.addEventListener("click", () => {
      goToSlide(activeIndex - 1);
      restartAutoplay();
    });

    reviewsNextBtn?.addEventListener("click", () => {
      goToSlide(activeIndex + 1);
      restartAutoplay();
    });

    function stopAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function startAutoplay() {
      stopAutoplay();
      if (!mobileMq.matches || prefersReduced) return;
      autoplayTimer = setInterval(() => {
        const nextIdx = activeIndex + 1 >= reviewCards.length ? 0 : activeIndex + 1;
        goToSlide(nextIdx);
      }, 5000);
    }

    function restartAutoplay() {
      startAutoplay();
    }

    // Pausa o avanço automático quando o usuário interage por toque ou foco
    reviewsTrack.addEventListener("pointerdown", stopAutoplay, { passive: true });
    reviewsTrack.addEventListener("focusin", stopAutoplay);

    const handleMqChange = () => {
      if (mobileMq.matches) {
        syncActiveFromScroll();
        startAutoplay();
      } else {
        stopAutoplay();
        reviewsTrack.scrollLeft = 0;
        updateCarouselUI(0);
      }
    };

    if (typeof mobileMq.addEventListener === "function") {
      mobileMq.addEventListener("change", handleMqChange);
    } else if (typeof mobileMq.addListener === "function") {
      mobileMq.addListener(handleMqChange);
    }

    updateCarouselUI(0);
    startAutoplay();
  }
});
