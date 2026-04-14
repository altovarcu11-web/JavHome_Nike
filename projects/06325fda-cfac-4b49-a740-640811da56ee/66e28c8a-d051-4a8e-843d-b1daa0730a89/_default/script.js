(function () {
  "use strict";

  var config = {
    checkoutUrl: "",
    analyticsIds: {
      metaPixelId: "",
      tiktokPixelId: "",
      gaMeasurementId: ""
    }
  };

  var copy = {
    en: {
      navBenefits: "Benefits",
      navStyle: "Style",
      navFaq: "FAQ",
      heroEyebrow: "Nike Air Max 90",
      heroTitle: "Step Into the Icon",
      heroCopy: "The Nike Air Max 90 delivers visible Air comfort, classic Nike heritage, and everyday street style for the way you move now.",
      priceLine: "Available at $120 USD.",
      primaryCta: "Shop the Air Max 90",
      secondaryCta: "See the Style",
      proofValue: "Nike heritage and daily wearability",
      proofComfort: "Visible comfort for city movement",
      proofMarkets: "Built for US and Latin American audiences",
      benefitsEyebrow: "Everyday rotation",
      benefitsTitle: "Classic Air Max energy, ready for your day",
      benefitIconTitle: "Icon status",
      benefitIconText: "A recognizable Nike classic with streetwear credibility that still feels current.",
      benefitComfortTitle: "Visible comfort",
      benefitComfortText: "Max Air cushioning helps carry you through city days, campus plans, gym commutes, and weekend movement.",
      benefitFitsTitle: "Outfit versatility",
      benefitFitsText: "Pair it with denim, cargos, activewear, or relaxed layers without overthinking the fit.",
      benefitValueTitle: "Everyday value",
      benefitValueText: "At $120 USD, it brings Nike heritage and daily wearability into a smart price point.",
      styleEyebrow: "One sneaker. Every fit.",
      styleTitle: "Street-ready style with comfort that stays in rotation",
      styleCopy: "The Nike Air Max 90 brings a recognizable streetwear icon into your everyday rotation, with visible Max Air cushioning, clean Nike heritage details, and a shape that works with denim, cargos, activewear, and weekend fits.",
      proofEyebrow: "Early reactions",
      proofTitle: "Ready for customer and creator proof",
      quoteOne: "[Customer quote placeholder] \"The pair I reach for when I need comfort and a clean fit.\"",
      quoteTwo: "[Customer quote placeholder] \"Easy to style, comfortable all day, and instantly recognizable.\"",
      quoteThree: "[Creator quote placeholder] \"A classic silhouette that works with almost every outfit.\"",
      movementEyebrow: "Built for movement",
      movementTitle: "From morning plans to late plans",
      movementCopy: "Street-ready style with the comfort to stay in rotation from morning to night.",
      faqEyebrow: "Questions",
      faqTitle: "Air Max 90 FAQ",
      faqOneQuestion: "Is the Nike Air Max 90 good for everyday wear?",
      faqOneAnswer: "Yes. The Air Max 90 is designed as a lifestyle sneaker with visible Max Air cushioning and a versatile shape that works for daily city movement, casual plans, and everyday outfits.",
      faqTwoQuestion: "What outfits work with the Air Max 90?",
      faqTwoAnswer: "It pairs easily with denim, cargos, joggers, activewear, and relaxed streetwear layers, making it a strong one-sneaker option for multiple looks.",
      faqThreeQuestion: "Is this a performance running shoe?",
      faqThreeAnswer: "This launch positions the Air Max 90 as a lifestyle sneaker for streetwear, daily comfort, and casual movement, not as a technical running claim.",
      faqFourQuestion: "How much does it cost?",
      faqFourAnswer: "The Nike Air Max 90 is positioned at $120 USD for this launch.",
      faqFiveQuestion: "Is the copy available in English and Spanish?",
      faqFiveAnswer: "Yes. The landing page supports both English and Spanish for audiences in the United States, Mexico, Colombia, and Argentina.",
      finalEyebrow: "Nike Air Max 90",
      finalTitle: "Ready for classic Air Max style in your daily rotation?",
      finalCopy: "Visible Air comfort, heritage style, and everyday versatility for $120 USD.",
      readinessTitle: "Launch readiness note",
      readinessCopy: "Checkout URL, production analytics IDs, canonical URL, Product offer URL, and social share image URLs are not active on this build. CTA clicks are tracked through safe client-side hooks and will hand off to checkout once the approved URL is configured.",
      backTop: "Back to top"
    },
    es: {
      navBenefits: "Beneficios",
      navStyle: "Estilo",
      navFaq: "FAQ",
      heroEyebrow: "Nike Air Max 90",
      heroTitle: "Ponte el Ícono",
      heroCopy: "El Nike Air Max 90 combina comodidad Air visible, herencia clásica de Nike y estilo urbano para moverte como vives hoy.",
      priceLine: "Disponible por $120 USD.",
      primaryCta: "Compra el Air Max 90",
      secondaryCta: "Ver el Estilo",
      proofValue: "Herencia Nike y uso diario",
      proofComfort: "Comodidad visible para la ciudad",
      proofMarkets: "Creado para audiencias de EE. UU. y Latinoamérica",
      benefitsEyebrow: "Rotación diaria",
      benefitsTitle: "Energía Air Max clásica, lista para tu día",
      benefitIconTitle: "Estatus de ícono",
      benefitIconText: "Un clásico reconocible de Nike con credibilidad streetwear que sigue sintiéndose actual.",
      benefitComfortTitle: "Comodidad visible",
      benefitComfortText: "La amortiguación Max Air acompaña tus días en la ciudad, la universidad, los traslados al gym y los planes de fin de semana.",
      benefitFitsTitle: "Versatilidad de looks",
      benefitFitsText: "Combínalo con denim, cargos, ropa deportiva o capas relajadas sin pensar de más.",
      benefitValueTitle: "Valor inteligente",
      benefitValueText: "Por $120 USD, suma herencia Nike y uso diario con un precio accesible para la categoría.",
      styleEyebrow: "Un sneaker. Todos tus looks.",
      styleTitle: "Estilo listo para la calle con comodidad para tu rotación",
      styleCopy: "El Nike Air Max 90 lleva un ícono del streetwear a tu rotación diaria, con amortiguación Max Air visible, detalles clásicos de Nike y una silueta que combina con denim, cargos, ropa deportiva y looks de fin de semana.",
      proofEyebrow: "Primeras reacciones",
      proofTitle: "Listo para prueba de clientes y creadores",
      quoteOne: "[Testimonio de cliente] \"El par que uso cuando quiero comodidad y un look limpio.\"",
      quoteTwo: "[Testimonio de cliente] \"Fácil de combinar, cómodo todo el día y reconocible al instante.\"",
      quoteThree: "[Testimonio de creador] \"Una silueta clásica que funciona con casi cualquier outfit.\"",
      movementEyebrow: "Hecho para moverte",
      movementTitle: "Del primer plan al último",
      movementCopy: "Estilo listo para la calle con comodidad para seguir en tu rotación de la mañana a la noche.",
      faqEyebrow: "Preguntas",
      faqTitle: "FAQ Air Max 90",
      faqOneQuestion: "¿El Nike Air Max 90 sirve para uso diario?",
      faqOneAnswer: "Sí. El Air Max 90 funciona como sneaker lifestyle, con amortiguación Max Air visible y una silueta versátil para moverte por la ciudad, salir con amigos y armar looks de todos los días.",
      faqTwoQuestion: "¿Con qué outfits combina el Air Max 90?",
      faqTwoAnswer: "Va bien con denim, cargos, joggers, ropa deportiva y capas de streetwear relajadas, así que puede ser tu opción para muchos planes y estilos.",
      faqThreeQuestion: "¿Es un tenis de running de alto rendimiento?",
      faqThreeAnswer: "Esta campaña lo presenta como sneaker lifestyle para streetwear, comodidad diaria y movimiento casual, sin hacer promesas de running técnico.",
      faqFourQuestion: "¿Cuánto cuesta?",
      faqFourAnswer: "El Nike Air Max 90 está posicionado en $120 USD para este lanzamiento.",
      faqFiveQuestion: "¿La página debe estar en inglés y español?",
      faqFiveAnswer: "Sí. La experiencia está disponible en inglés y español para audiencias en Estados Unidos, México, Colombia y Argentina.",
      finalEyebrow: "Nike Air Max 90",
      finalTitle: "¿Listo para sumar estilo Air Max clásico a tu rotación diaria?",
      finalCopy: "Comodidad Air visible, estilo con herencia y versatilidad diaria por $120 USD.",
      readinessTitle: "Nota de preparación para lanzamiento",
      readinessCopy: "La URL de checkout, los IDs de analítica de producción, la URL canónica, la URL de oferta Product y las URLs de imagen para compartir no están activos en este build. Los clics en CTA se registran con hooks seguros del cliente y se enviarán al checkout cuando la URL aprobada esté configurada.",
      backTop: "Volver arriba"
    }
  };

  var utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

  function collectUtms() {
    var params = new URLSearchParams(window.location.search);
    var stored = {};

    utmKeys.forEach(function (key) {
      var value = params.get(key);
      if (value) {
        stored[key] = value;
      }
    });

    if (Object.keys(stored).length) {
      sessionStorage.setItem("airmax90_utms", JSON.stringify(stored));
      return stored;
    }

    try {
      return JSON.parse(sessionStorage.getItem("airmax90_utms") || "{}");
    } catch (error) {
      return {};
    }
  }

  function appendUtms(url, utms) {
    if (!url) {
      return "";
    }

    var destination = new URL(url, window.location.href);
    Object.keys(utms).forEach(function (key) {
      destination.searchParams.set(key, utms[key]);
    });
    return destination.toString();
  }

  function track(name, detail) {
    var payload = Object.assign({
      event: name,
      product: "Nike Air Max 90",
      price: 120,
      currency: "USD",
      language: document.documentElement.lang
    }, detail || {});

    window.dispatchEvent(new CustomEvent("airmax90:track", { detail: payload }));

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }
  }

  function setLanguage(lang) {
    var dictionary = copy[lang] || copy.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      if (dictionary[key]) {
        node.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-lang-button]").forEach(function (button) {
      var active = button.getAttribute("data-lang-button") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    localStorage.setItem("airmax90_language", lang);
    track("language_change", { selected_language: lang });
  }

  function configureCtas() {
    var utms = collectUtms();
    var checkout = appendUtms(config.checkoutUrl, utms);

    document.querySelectorAll("[data-cta='primary']").forEach(function (link) {
      if (checkout) {
        link.href = checkout;
      }
      link.addEventListener("click", function (event) {
        track(link.getAttribute("data-track") || "cta_click", {
          checkout_configured: Boolean(checkout),
          utms: utms
        });

        if (!checkout) {
          event.preventDefault();
          var target = document.getElementById("launch-readiness");
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            target.focus({ preventScroll: true });
          }
        }
      });
    });

    document.querySelectorAll("[data-track]:not([data-cta='primary'])").forEach(function (node) {
      node.addEventListener("click", function () {
        track(node.getAttribute("data-track"), { utms: utms });
      });
    });
  }

  function init() {
    window.AIRMAX90_CONFIG = config;
    window.airmax90Track = track;
    window.airmax90Events = {
      viewContent: function () {
        track("view_content");
      },
      addToCart: function () {
        track("add_to_cart_unavailable");
      },
      purchase: function () {
        track("purchase_unavailable");
      }
    };

    document.querySelectorAll("[data-lang-button]").forEach(function (button) {
      button.addEventListener("click", function () {
        setLanguage(button.getAttribute("data-lang-button"));
      });
    });

    setLanguage(localStorage.getItem("airmax90_language") || "en");
    configureCtas();
    track("landing_page_view", { utms: collectUtms() });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
