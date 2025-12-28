(() => {
  // ...existing code...
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // =========================
  // Header elevation on scroll
  // =========================
  const header = $(".site-header[data-elevate]");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-elevated", window.scrollY > 6);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // =========================
  // Mobile nav (hamburger)
  // =========================
  const toggleBtn = $("[data-nav-toggle]");
  const panel = $("[data-nav-panel]");

  const setNavOpen = (open) => {
    if (!toggleBtn || !panel) return;
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    panel.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("nav-open", open);
  };

  if (toggleBtn && panel) {
    toggleBtn.addEventListener("click", () => {
      const open = toggleBtn.getAttribute("aria-expanded") === "true";
      setNavOpen(!open);
    });

    // Close on outside click (mobile overlayless style: treat body as outside)
    document.addEventListener("click", (e) => {
      const open = toggleBtn.getAttribute("aria-expanded") === "true";
      if (!open) return;
      const t = e.target;
      const clickedInside = panel.contains(t) || toggleBtn.contains(t);
      if (!clickedInside) setNavOpen(false);
    });

    // Close on ESC
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const open = toggleBtn.getAttribute("aria-expanded") === "true";
      if (open) setNavOpen(false);
    });

    // Close after clicking a nav link (mobile)
    $$(".nav-links a", panel).forEach((a) => {
      a.addEventListener("click", () => setNavOpen(false));
    });
  }

  // =========================
  // FAQ: optionally keep only one open
  // =========================
  const accRoot = $("[data-accordion]");
  if (accRoot) {
    $$(".acc", accRoot).forEach((d) => {
      d.addEventListener("toggle", () => {
        if (!d.open) return;
        $$(".acc", accRoot).forEach((other) => {
          if (other !== d) other.open = false;
        });
      });
    });
  }

  // =========================
  // Scroll reveal
  // =========================
  const revealEls = $$("[data-reveal]");
  if (revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("is-inview");
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // =========================
  // i18n (EN / PT / ES / FR)
  // =========================
  const dict = {
    en: {
      "nav.properties": "Properties",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.book": "Book a visit",
      "nav.language": "Language",

      "hero.eyebrow": "Curatorship • Discretion • Prestige",
      "hero.titleA": "Properties of",
      "hero.titleB": "True Value",
      "hero.sub": "Private selection of timeless homes and discreet advisory.",
      "hero.ctaPrimary": "View portfolio",
      "hero.ctaSecondary": "Our philosophy",
      "hero.kpi1": "Years of trust",
      "hero.kpi2": "Client discretion",
      "hero.kpi3": "Fast response",

      "properties.eyebrow": "Private selection",
      "properties.title": "Properties in Portfolio",
      "properties.sub": "A refined shortlist — updated on request.",
      "properties.request": "Request details",
      "properties.tag1": "Coastal",
      "properties.tag2": "Urban",
      "properties.tag3": "Estate",
      "properties.tag4": "Riverside",
      "properties.p1.title": "Villa with Pool",
      "properties.p1.loc": "Cascais, Portugal",
      "properties.p2.title": "Penthouse View Trip",
      "properties.p2.loc": "Lisbon, Portugal",
      "properties.p3.title": "Classic Historic Farm",
      "properties.p3.loc": "Sintra, Portugal",
      "properties.p4.title": "Palace View of Douro",
      "properties.p4.loc": "Porto, Portugal",

      "about.eyebrow": "Our purpose",
      "about.title": "Guardians of Legacy",
      "about.sub": "We preserve family heritage with discretion, precision, and timeless standards.",
      "about.b1": "Absolute discretion in high-value assets",
      "about.b2": "Personalized assessment and pricing strategy",
      "about.b3": "End-to-end assistance, from screening to closing",
      "about.cta": "Learn our method",

      "testimonials.eyebrow": "Your heritage",
      "testimonials.title": "Established Confidence",
      "testimonials.q1": "“A discreet and impeccable process from first call to signing.”",
      "testimonials.a1": "Filomena P.",
      "testimonials.q2": "“They understood our needs instantly and protected our privacy throughout.”",
      "testimonials.a2": "Ivo N.",
      "testimonials.q3": "“We found the perfect property with calm guidance and clear communication.”",
      "testimonials.a3": "Carla M.",

      "faq.title": "Common Questions",
      "faq.sub": "Direct answers. Discreet process.",
      "faq.q1": "What is the valuation process?",
      "faq.a1": "We combine comparable analysis, market momentum, and on-site technical review.",
      "faq.q2": "How do you ensure client privacy?",
      "faq.a2": "We use private viewings, vetted counterparties, and need-to-know documentation flow.",
      "faq.q3": "Do you work with international clients?",
      "faq.a3": "Yes. We support multilingual communication and coordinate remote steps securely.",

      "contact.title": "Correspondence",
      "contact.addrLabel": "Address:",
      "contact.addr": "Avenida da Liberdade, 10 — Lisboa",
      "contact.phoneLabel": "Phone:",
      "contact.note": "For confidentiality, details are shared after initial screening.",
      "contact.formTitle": "Private Consultation",
      "contact.name": "Name",
      "contact.email": "Email",
      "contact.phone": "Phone",
      "contact.intent": "Intent",
      "contact.intentBuy": "Buy",
      "contact.intentSell": "Sell",
      "contact.intentInvest": "Invest",
      "contact.message": "Message",
      "contact.send": "Send message",
      "contact.disclaimer": "Demo form (no backend). Connect to your API/email service.",

      "footer.tagline": "Discreet advisory for timeless property.",
      "footer.sitemap": "Site map",
      "footer.contact": "Contact",
      "footer.legal": "Legal",
      "footer.backTop": "Back to top",
      "footer.privacy": "Privacy policy",
      "footer.terms": "Terms",
      "footer.rights": "All rights reserved.",
      "footer.note": "Information shown is indicative. Details provided after screening.",
      "footer.testimonials": "Testimonials",
      "footer.addrLabel": "Address",
      "footer.emailLabel": "Email",
      "footer.phoneLabel": "Phone",
      "footer.hoursLabel": "Hours",
      "footer.hoursValue": "Mon–Fri • 09:00–19:00",
      "footer.licenseLabel": "License",
      "footer.trust1": "Discretion-first process",
      "footer.trust2": "Qualified screening & private viewings",
      "footer.trust3": "Response within 24h"
    },

    pt: {
      "nav.properties": "Propriedades",
      "nav.about": "Sobre",
      "nav.contact": "Contacto",
      "nav.book": "Agendar visita",
      "nav.language": "Idioma",

      "hero.eyebrow": "Curadoria • Discrição • Prestígio",
      "hero.titleA": "Propriedades de",
      "hero.titleB": "Verdadeiro Valor",
      "hero.sub": "Seleção privada de casas intemporais e consultoria discreta.",
      "hero.ctaPrimary": "Ver portfólio",
      "hero.ctaSecondary": "A nossa filosofia",
      "hero.kpi1": "Anos de confiança",
      "hero.kpi2": "Discrição total",
      "hero.kpi3": "Resposta rápida",

      "properties.eyebrow": "Seleção privada",
      "properties.title": "Propriedades em Carteira",
      "properties.sub": "Uma lista refinada — atualizada sob pedido.",
      "properties.request": "Pedir detalhes",
      "properties.tag1": "Litoral",
      "properties.tag2": "Urbano",
      "properties.tag3": "Quinta",
      "properties.tag4": "Ribeirinho",
      "properties.p1.title": "Moradia com Piscina",
      "properties.p1.loc": "Cascais, Portugal",
      "properties.p2.title": "Penthouse Vista Tripla",
      "properties.p2.loc": "Lisboa, Portugal",
      "properties.p3.title": "Quinta Histórica Clássica",
      "properties.p3.loc": "Sintra, Portugal",
      "properties.p4.title": "Palacete Vista Douro",
      "properties.p4.loc": "Porto, Portugal",

      "about.eyebrow": "O nosso propósito",
      "about.title": "Guardiões de Legado",
      "about.sub": "Preservamos patrimónios familiares com discrição, rigor e padrões intemporais.",
      "about.b1": "Discrição absoluta em ativos de elevado valor",
      "about.b2": "Avaliação personalizada e estratégia de preço",
      "about.b3": "Acompanhamento completo, da triagem ao fecho",
      "about.cta": "Conhecer o método",

      "testimonials.eyebrow": "O seu património",
      "testimonials.title": "Confiança Estabelecida",
      "testimonials.q1": "“Um processo discreto e impecável desde o primeiro contacto até à escritura.”",
      "testimonials.a1": "Filomena P.",
      "testimonials.q2": "“Compreenderam as nossas necessidades de imediato e protegeram a nossa privacidade.”",
      "testimonials.a2": "Ivo N.",
      "testimonials.q3": "“Encontrámos a propriedade ideal com orientação calma e comunicação clara.”",
      "testimonials.a3": "Carla M.",

      "faq.title": "Questões Comuns",
      "faq.sub": "Respostas diretas. Processo discreto.",
      "faq.q1": "Qual é o processo de avaliação?",
      "faq.a1": "Combinamos comparativos, momento de mercado e revisão técnica no local.",
      "faq.q2": "Como garantem a privacidade dos clientes?",
      "faq.a2": "Usamos visitas privadas, contrapartes validadas e documentação por necessidade.",
      "faq.q3": "Trabalham com clientes internacionais?",
      "faq.a3": "Sim. Suporte multilingue e coordenação segura de etapas remotas.",

      "contact.title": "Correspondência",
      "contact.addrLabel": "Morada:",
      "contact.addr": "Avenida da Liberdade, 10 — Lisboa",
      "contact.phoneLabel": "Telefone:",
      "contact.note": "Por confidencialidade, partilhamos detalhes após triagem inicial.",
      "contact.formTitle": "Consulta Privada",
      "contact.name": "Nome",
      "contact.email": "Email",
      "contact.phone": "Telefone",
      "contact.intent": "Objetivo",
      "contact.intentBuy": "Comprar",
      "contact.intentSell": "Vender",
      "contact.intentInvest": "Investir",
      "contact.message": "Mensagem",
      "contact.send": "Enviar mensagem",
      "contact.disclaimer": "Formulário demo (sem backend). Ligue ao seu serviço de API/email.",

      "footer.tagline": "Consultoria discreta para património intemporal.",
      "footer.sitemap": "Mapa do site",
      "footer.contact": "Contacto",
      "footer.legal": "Legal",
      "footer.backTop": "Voltar ao topo",
      "footer.privacy": "Política de Privacidade",
      "footer.terms": "Termos",
      "footer.rights": "Todos os direitos reservados.",
      "footer.note": "Informação indicativa. Detalhes após triagem.",
      "footer.testimonials": "Depoimentos",
      "footer.addrLabel": "Morada",
      "footer.emailLabel": "Email",
      "footer.phoneLabel": "Telefone",
      "footer.hoursLabel": "Horário",
      "footer.hoursValue": "Seg–Sex • 09:00–19:00",
      "footer.licenseLabel": "Licença",
      "footer.trust1": "Processo com discrição",
      "footer.trust2": "Triagem qualificada & visitas privadas",
      "footer.trust3": "Resposta em 24h"
    },

    es: {
      "nav.properties": "Propiedades",
      "nav.about": "Sobre nosotros",
      "nav.contact": "Contacto",
      "nav.book": "Reservar visita",
      "nav.language": "Idioma",

      "hero.eyebrow": "Curaduría • Discreción • Prestigio",
      "hero.titleA": "Propiedades de",
      "hero.titleB": "Verdadero Valor",
      "hero.sub": "Selección privada de hogares atemporales y asesoría discreta.",
      "hero.ctaPrimary": "Ver portafolio",
      "hero.ctaSecondary": "Nuestra filosofía",
      "hero.kpi1": "Años de confianza",
      "hero.kpi2": "Discreción total",
      "hero.kpi3": "Respuesta rápida",

      "properties.eyebrow": "Selección privada",
      "properties.title": "Propiedades en Portafolio",
      "properties.sub": "Una lista refinada — actualizada bajo solicitud.",
      "properties.request": "Solicitar detalles",
      "properties.tag1": "Costa",
      "properties.tag2": "Urbano",
      "properties.tag3": "Finca",
      "properties.tag4": "Ribera",
      "properties.p1.title": "Villa con Piscina",
      "properties.p1.loc": "Cascais, Portugal",
      "properties.p2.title": "Ático Vista Triple",
      "properties.p2.loc": "Lisboa, Portugal",
      "properties.p3.title": "Finca Histórica Clásica",
      "properties.p3.loc": "Sintra, Portugal",
      "properties.p4.title": "Palacete con Vista al Duero",
      "properties.p4.loc": "Oporto, Portugal",

      "about.eyebrow": "Nuestro propósito",
      "about.title": "Guardianes del Legado",
      "about.sub": "Preservamos el patrimonio familiar con discreción, precisión y estándares atemporales.",
      "about.b1": "Discreción absoluta en activos de alto valor",
      "about.b2": "Valoración personalizada y estrategia de precio",
      "about.b3": "Acompañamiento integral, del filtro al cierre",
      "about.cta": "Conocer el método",

      "testimonials.eyebrow": "Tu patrimonio",
      "testimonials.title": "Confianza Consolidada",
      "testimonials.q1": "“Un proceso discreto e impecable desde la primera llamada hasta la firma.”",
      "testimonials.a1": "Filomena P.",
      "testimonials.q2": "“Entendieron nuestras necesidades y protegieron nuestra privacidad en todo momento.”",
      "testimonials.a2": "Ivo N.",
      "testimonials.q3": "“Encontramos la propiedad perfecta con calma, claridad y buen criterio.”",
      "testimonials.a3": "Carla M.",

      "faq.title": "Preguntas Frecuentes",
      "faq.sub": "Respuestas directas. Proceso discreto.",
      "faq.q1": "¿Cuál es el proceso de valoración?",
      "faq.a1": "Combinamos comparables, dinámica de mercado y revisión técnica in situ.",
      "faq.q2": "¿Cómo aseguran la privacidad del cliente?",
      "faq.a2": "Visitas privadas, contrapartes verificadas y flujo documental por necesidad.",
      "faq.q3": "¿Trabajan con clientes internacionales?",
      "faq.a3": "Sí. Soporte multilingüe y coordinación segura de pasos remotos.",

      "contact.title": "Correspondencia",
      "contact.addrLabel": "Dirección:",
      "contact.addr": "Avenida da Liberdade, 10 — Lisboa",
      "contact.phoneLabel": "Teléfono:",
      "contact.note": "Por confidencialidad, compartimos detalles tras el filtro inicial.",
      "contact.formTitle": "Consulta Privada",
      "contact.name": "Nombre",
      "contact.email": "Email",
      "contact.phone": "Teléfono",
      "contact.intent": "Interés",
      "contact.intentBuy": "Comprar",
      "contact.intentSell": "Vender",
      "contact.intentInvest": "Invertir",
      "contact.message": "Mensaje",
      "contact.send": "Enviar mensaje",
      "contact.disclaimer": "Formulario demo (sin backend). Conecta con tu API/servicio de email.",

      "footer.tagline": "Asesoría discreta para patrimonio atemporal.",
      "footer.sitemap": "Mapa del sitio",
      "footer.contact": "Contacto",
      "footer.legal": "Legal",
      "footer.backTop": "Volver arriba",
      "footer.privacy": "Política de privacidad",
      "footer.terms": "Términos",
      "footer.rights": "Todos los derechos reservados.",
      "footer.note": "Información orientativa. Detalles tras la validación.",
      "footer.testimonials": "Testimonios",
      "footer.addrLabel": "Dirección",
      "footer.emailLabel": "Email",
      "footer.phoneLabel": "Teléfono",
      "footer.hoursLabel": "Horario",
      "footer.hoursValue": "Lun–Vie • 09:00–19:00",
      "footer.licenseLabel": "Licencia",
      "footer.trust1": "Proceso con discreción",
      "footer.trust2": "Filtro cualificado y visitas privadas",
      "footer.trust3": "Respuesta en 24h"
    },

    fr: {
      "nav.properties": "Biens",
      "nav.about": "À propos",
      "nav.contact": "Contact",
      "nav.book": "Réserver une visite",
      "nav.language": "Langue",

      "hero.eyebrow": "Curation • Discrétion • Prestige",
      "hero.titleA": "Des biens de",
      "hero.titleB": "Vraie Valeur",
      "hero.sub": "Sélection privée de demeures intemporelles et conseil discret.",
      "hero.ctaPrimary": "Voir le portfolio",
      "hero.ctaSecondary": "Notre philosophie",
      "hero.kpi1": "Années de confiance",
      "hero.kpi2": "Discrétion totale",
      "hero.kpi3": "Réponse rapide",

      "properties.eyebrow": "Sélection privée",
      "properties.title": "Biens au Portfolio",
      "properties.sub": "Une liste raffinée — mise à jour sur demande.",
      "properties.request": "Demander les détails",
      "properties.tag1": "Côte",
      "properties.tag2": "Urbain",
      "properties.tag3": "Domaine",
      "properties.tag4": "Bord de fleuve",
      "properties.p1.title": "Villa avec Piscine",
      "properties.p1.loc": "Cascais, Portugal",
      "properties.p2.title": "Penthouse Vue Triple",
      "properties.p2.loc": "Lisbonne, Portugal",
      "properties.p3.title": "Ferme Historique Classique",
      "properties.p3.loc": "Sintra, Portugal",
      "properties.p4.title": "Palais Vue sur le Douro",
      "properties.p4.loc": "Porto, Portugal",

      "about.eyebrow": "Notre mission",
      "about.title": "Gardiens d’Héritage",
      "about.sub": "Nous préservons les patrimoines familiaux avec discrétion, précision et standards intemporels.",
      "about.b1": "Discrétion absolue sur les actifs de grande valeur",
      "about.b2": "Estimation personnalisée et stratégie de prix",
      "about.b3": "Accompagnement complet, du filtrage à la signature",
      "about.cta": "Découvrir la méthode",

      "testimonials.eyebrow": "Votre patrimoine",
      "testimonials.title": "Confiance Établie",
      "testimonials.q1": "« Un processus discret et irréprochable du premier appel à la signature. »",
      "testimonials.a1": "Filomena P.",
      "testimonials.q2": "« Ils ont compris nos besoins et protégé notre confidentialité. »",
      "testimonials.a2": "Ivo N.",
      "testimonials.q3": "« Nous avons trouvé le bien idéal avec calme, clarté et exigence. »",
      "testimonials.a3": "Carla M.",

      "faq.title": "Questions Fréquentes",
      "faq.sub": "Réponses directes. Processus discret.",
      "faq.q1": "Quel est le processus d’estimation ?",
      "faq.a1": "Nous combinons comparables, dynamique de marché et revue technique sur place.",
      "faq.q2": "Comment garantissez-vous la confidentialité ?",
      "faq.a2": "Visites privées, parties vérifiées et documentation au strict besoin.",
      "faq.q3": "Travaillez-vous avec des clients internationaux ?",
      "faq.a3": "Oui. Support multilingue et coordination sécurisée à distance.",

      "contact.title": "Correspondance",
      "contact.addrLabel": "Adresse :",
      "contact.addr": "Avenida da Liberdade, 10 — Lisbonne",
      "contact.phoneLabel": "Téléphone :",
      "contact.note": "Par confidentialité, les détails sont partagés après un premier échange.",
      "contact.formTitle": "Consultation Privée",
      "contact.name": "Nom",
      "contact.email": "Email",
      "contact.phone": "Téléphone",
      "contact.intent": "Objectif",
      "contact.intentBuy": "Acheter",
      "contact.intentSell": "Vendre",
      "contact.intentInvest": "Investir",
      "contact.message": "Message",
      "contact.send": "Envoyer",
      "contact.disclaimer": "Formulaire démo (sans backend). Connectez votre API/service email.",

      "footer.tagline": "Conseil discret pour un patrimoine intemporel.",
      "footer.sitemap": "Plan du site",
      "footer.contact": "Contact",
      "footer.legal": "Mentions légales",
      "footer.backTop": "Haut de page",
      "footer.privacy": "Politique de confidentialité",
      "footer.terms": "Conditions",
      "footer.rights": "Tous droits réservés.",
      "footer.note": "Informations indicatives. Détails après présélection.",
      "footer.testimonials": "Témoignages",
      "footer.addrLabel": "Adresse",
      "footer.emailLabel": "Email",
      "footer.phoneLabel": "Téléphone",
      "footer.hoursLabel": "Horaires",
      "footer.hoursValue": "Lun–Ven • 09:00–19:00",
      "footer.licenseLabel": "Licence",
      "footer.trust1": "Processus discret",
      "footer.trust2": "Sélection qualifiée et visites privées",
      "footer.trust3": "Réponse sous 24 h"
    }
  };

  const getInitialLang = () => {
    const saved = localStorage.getItem("lang");
    if (saved && dict[saved]) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return dict[nav] ? nav : "en";
  };

  const setLang = (lang) => {
    if (!dict[lang]) return;
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = dict[lang][key];
      if (typeof value === "string") el.textContent = value;
    });

    const sel = $("[data-lang-select]");
    if (sel) sel.value = lang;
  };

  const langSelect = $("[data-lang-select]");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => setLang(e.target.value));
  }
  setLang(getInitialLang());

  // =========================
  // Footer year
  // =========================
  const yearEl = $("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // =========================
  // Contact form (demo)
  // =========================
  const form = $(".form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Demo only: integrate here (fetch/AJAX/email service)
      form.reset();
    });
  }
})();