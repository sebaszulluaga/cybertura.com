export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export type Dictionary = {
  nav: {
    services: string;
    order: string;
    language: string;
  };
  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustLabel: string;
    stats: {
      speedLabel: string;
      speedValue: string;
      designLabel: string;
      designValue: string;
      seoLabel: string;
      seoValue: string;
    };
    sectionEyebrow: string;
    sectionTitle: string;
    sectionDescription: string;
    cards: Array<{
      title: string;
      description: string;
    }>;
    processEyebrow: string;
    processTitle: string;
    processDescription: string;
    process: Array<{
      title: string;
      description: string;
    }>;
    cta: {
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    bestValue: string;
    includes: string;
    choose: string;
    detailsTitle: string;
    detailsDescription: string;
    detailCards: Array<{
      title: string;
      description: string;
    }>;
  };
  packages: {
    starter: {
      name: string;
      tagline: string;
      description: string;
      short: string;
      includes: string[];
    };
    business: {
      name: string;
      tagline: string;
      description: string;
      short: string;
      includes: string[];
    };
    premium: {
      name: string;
      tagline: string;
      description: string;
      short: string;
      includes: string[];
    };
  };
  order: {
    eyebrow: string;
    title: string;
    description: string;
    formTitle: string;
    formDescription: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    countryLabel: string;
    countryPlaceholder: string;
    countryHint: string;
    packageLabel: string;
    packageTitle: string;
    packageDescription: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    required: string;
    submit: string;
    sending: string;
    successTitle: string;
    successDescription: string;
    successAction: string;
    anotherRequest: string;
    backToServices: string;
    error: string;
    validation: {
      name: string;
      email: string;
      packageId: string;
      description: string;
    };
  };
  footer: {
    description: string;
    copyright: string;
    services: string;
    order: string;
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    nav: {
      services: "Servicios",
      order: "Solicitar sitio",
      language: "Idioma",
    },
    home: {
      eyebrow: "CYBERTURA Web Studio",
      title: "Tu web profesional en días, no semanas",
      subtitle:
        "Diseñamos páginas web rápidas, elegantes y orientadas a conversión para negocios que necesitan lanzar sin perder calidad.",
      primaryCta: "Solicitar mi sitio web",
      secondaryCta: "Ver paquetes",
      trustLabel: "Lanzamientos rápidos para founders y equipos modernos",
      stats: {
        speedLabel: "primera versión",
        speedValue: "48h",
        designLabel: "mobile first",
        designValue: "100%",
        seoLabel: "optimizado",
        seoValue: "SEO-ready",
      },
      sectionEyebrow: "Diseño que vende",
      sectionTitle: "Una experiencia premium desde la primera impresión",
      sectionDescription:
        "Creamos interfaces limpias, veloces y pensadas para convertir visitantes en clientes reales.",
      cards: [
        {
          title: "Velocidad",
          description:
            "Arquitectura moderna, carga rápida y una experiencia fluida en todos los dispositivos.",
        },
        {
          title: "Diseño premium",
          description:
            "Dirección visual cuidada, jerarquía clara y estética SaaS de alto impacto.",
        },
        {
          title: "Conversión",
          description:
            "CTA estratégicos, formularios simples y recorridos diseñados para generar solicitudes.",
        },
        {
          title: "Listo para escalar",
          description:
            "Código ordenado, SEO técnico base y estructura preparada para crecer.",
        },
      ],
      processEyebrow: "Proceso simple",
      processTitle: "De idea a sitio publicado sin fricción",
      processDescription:
        "Un flujo transparente para validar, diseñar y entregar tu web con claridad.",
      process: [
        {
          title: "Briefing",
          description:
            "Recopilamos objetivos, referencias, contenido y requisitos del proyecto.",
        },
        {
          title: "Diseño",
          description:
            "Construimos una experiencia visual alineada con tu marca y tus conversiones.",
        },
        {
          title: "Entrega",
          description:
            "Publicamos, revisamos detalles finales y dejamos todo listo para usar.",
        },
      ],
      cta: {
        title: "¿Listo para lanzar una web que se vea profesional desde el día uno?",
        description:
          "Cuéntanos qué necesitas y recibe una propuesta clara para empezar.",
        primaryCta: "Empezar ahora",
        secondaryCta: "Ver servicios",
      },
    },
    services: {
      eyebrow: "Servicios",
      title: "Paquetes de desarrollo web para cada etapa",
      description:
        "Elige una base clara para tu proyecto. Todos los paquetes incluyen diseño responsive, código moderno y revisión final antes de entrega.",
      cta: "Elegir paquete",
      bestValue: "Más solicitado",
      includes: "Incluye",
      choose: "Elegir",
      detailsTitle: "Todo pensado para vender mejor",
      detailsDescription:
        "No solo entregamos una página bonita: optimizamos estructura, velocidad y mensaje para que tu sitio trabaje por tu negocio.",
      detailCards: [
        {
          title: "Claridad comercial",
          description:
            "Organizamos el contenido para que el usuario entienda tu oferta en segundos.",
        },
        {
          title: "Performance",
          description:
            "Componentes ligeros y buenas prácticas para una experiencia rápida.",
        },
        {
          title: "Entrega lista para producción",
          description:
            "Código probado, rutas limpias y preparación para deploy en Vercel.",
        },
      ],
    },
    packages: {
      starter: {
        name: "Starter",
        tagline: "Landing page básica",
        description:
          "Ideal para validar una idea, presentar un servicio o capturar contactos con una página simple y efectiva.",
        short: "Landing básica",
        includes: ["Diseño responsive", "Secciones esenciales", "CTA principal", "Entrega rápida"],
      },
      business: {
        name: "Business",
        tagline: "Landing + SEO + formulario",
        description:
          "Para negocios que necesitan presencia profesional, captación de leads y optimización básica para buscadores.",
        short: "Landing + SEO",
        includes: ["Todo en Starter", "SEO técnico base", "Formulario de contacto", "Optimización de conversión"],
      },
      premium: {
        name: "Premium",
        tagline: "Sitio completo tipo SaaS o empresa",
        description:
          "Para marcas que necesitan una web completa, escalable y con una experiencia digital de alto nivel.",
        short: "Sitio completo",
        includes: ["Todo en Business", "Múltiples secciones o páginas", "Sistema de contenido", "Preparación para escalar"],
      },
    },
    order: {
      eyebrow: "Solicitud",
      title: "Cuéntanos qué necesitas",
      description:
        "Completa el formulario y enviaremos tu solicitud directamente a CYBERTURA por Telegram.",
      formTitle: "Datos del proyecto",
      formDescription:
        "Usamos esta información para entender tu objetivo y prepararte una propuesta inicial.",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre completo",
      emailLabel: "Email",
      emailPlaceholder: "tu@email.com",
      countryLabel: "País",
      countryPlaceholder: "Ej. España",
      countryHint: "Opcional",
      packageLabel: "Tipo de paquete seleccionado",
      packageTitle: "Selecciona un paquete",
      packageDescription: "Puedes cambiarlo aquí o venir desde la página de servicios.",
      descriptionLabel: "Descripción del proyecto",
      descriptionPlaceholder: "Cuéntanos qué necesitas construir, plazos, referencias o dudas.",
      required: "Campo obligatorio",
      submit: "Enviar solicitud",
      sending: "Enviando...",
      successTitle: "Solicitud enviada",
      successDescription:
        "Gracias. Hemos recibido tu solicitud y la enviaremos al equipo de CYBERTURA.",
      successAction: "Enviar otra solicitud",
      anotherRequest: "Nueva solicitud",
      backToServices: "Volver a servicios",
      error: "No pudimos enviar la solicitud. Revisa tu conexión e inténtalo de nuevo.",
      validation: {
        name: "Ingresa tu nombre.",
        email: "Ingresa un email válido.",
        packageId: "Selecciona un paquete.",
        description: "Describe brevemente tu proyecto.",
      },
    },
    footer: {
      description: "Construimos páginas que convierten visitantes en clientes.",
      copyright: "© CYBERTURA. Todos los derechos reservados.",
      services: "Servicios",
      order: "Solicitar sitio",
    },
  },
  en: {
    nav: {
      services: "Services",
      order: "Request site",
      language: "Language",
    },
    home: {
      eyebrow: "CYBERTURA Web Studio",
      title: "Your professional website in days, not weeks",
      subtitle:
        "We build fast, elegant, conversion-focused websites for businesses that need to launch without compromising quality.",
      primaryCta: "Request my website",
      secondaryCta: "View packages",
      trustLabel: "Fast launches for founders and modern teams",
      stats: {
        speedLabel: "first version",
        speedValue: "48h",
        designLabel: "mobile first",
        designValue: "100%",
        seoLabel: "optimized",
        seoValue: "SEO-ready",
      },
      sectionEyebrow: "Design that sells",
      sectionTitle: "A premium experience from the first impression",
      sectionDescription:
        "We create clean, fast interfaces designed to turn visitors into real customers.",
      cards: [
        {
          title: "Speed",
          description:
            "Modern architecture, fast loading, and a smooth experience across every device.",
        },
        {
          title: "Premium design",
          description:
            "Careful visual direction, clear hierarchy, and a high-impact SaaS aesthetic.",
        },
        {
          title: "Conversion",
          description:
            "Strategic CTAs, simple forms, and journeys designed to generate requests.",
        },
        {
          title: "Ready to scale",
          description:
            "Clean code, base technical SEO, and a structure prepared to grow.",
        },
      ],
      processEyebrow: "Simple process",
      processTitle: "From idea to published website without friction",
      processDescription:
        "A transparent workflow to validate, design, and deliver your website with clarity.",
      process: [
        {
          title: "Briefing",
          description:
            "We gather goals, references, content, and project requirements.",
        },
        {
          title: "Design",
          description:
            "We build a visual experience aligned with your brand and conversions.",
        },
        {
          title: "Delivery",
          description:
            "We publish, review final details, and leave everything ready to use.",
        },
      ],
      cta: {
        title: "Ready to launch a website that looks professional from day one?",
        description:
          "Tell us what you need and receive a clear proposal to get started.",
        primaryCta: "Start now",
        secondaryCta: "View services",
      },
    },
    services: {
      eyebrow: "Services",
      title: "Web development packages for every stage",
      description:
        "Choose a clear foundation for your project. Every package includes responsive design, modern code, and a final review before delivery.",
      cta: "Choose package",
      bestValue: "Most requested",
      includes: "Includes",
      choose: "Choose",
      detailsTitle: "Built to sell better",
      detailsDescription:
        "We do not only deliver a beautiful page: we optimize structure, speed, and messaging so your site works for your business.",
      detailCards: [
        {
          title: "Commercial clarity",
          description:
            "We organize content so users understand your offer in seconds.",
        },
        {
          title: "Performance",
          description:
            "Lightweight components and best practices for a fast experience.",
        },
        {
          title: "Production-ready delivery",
          description:
            "Tested code, clean routes, and preparation for Vercel deployment.",
        },
      ],
    },
    packages: {
      starter: {
        name: "Starter",
        tagline: "Basic landing page",
        description:
          "Ideal for validating an idea, presenting a service, or capturing leads with a simple and effective page.",
        short: "Basic landing",
        includes: ["Responsive design", "Essential sections", "Main CTA", "Fast delivery"],
      },
      business: {
        name: "Business",
        tagline: "Landing + SEO + form",
        description:
          "For businesses that need a professional presence, lead capture, and basic search engine optimization.",
        short: "Landing + SEO",
        includes: ["Everything in Starter", "Base technical SEO", "Contact form", "Conversion optimization"],
      },
      premium: {
        name: "Premium",
        tagline: "Full SaaS or company website",
        description:
          "For brands that need a complete, scalable website with a high-level digital experience.",
        short: "Full website",
        includes: ["Everything in Business", "Multiple sections or pages", "Content system", "Scale-ready setup"],
      },
    },
    order: {
      eyebrow: "Request",
      title: "Tell us what you need",
      description:
        "Complete the form and we will send your request directly to CYBERTURA through Telegram.",
      formTitle: "Project details",
      formDescription:
        "We use this information to understand your goal and prepare an initial proposal.",
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      countryLabel: "Country",
      countryPlaceholder: "e.g. Spain",
      countryHint: "Optional",
      packageLabel: "Selected package type",
      packageTitle: "Select a package",
      packageDescription: "You can change it here or come from the services page.",
      descriptionLabel: "Project description",
      descriptionPlaceholder: "Tell us what you need to build, timelines, references, or questions.",
      required: "Required field",
      submit: "Send request",
      sending: "Sending...",
      successTitle: "Request sent",
      successDescription:
        "Thank you. We received your request and will send it to the CYBERTURA team.",
      successAction: "Send another request",
      anotherRequest: "New request",
      backToServices: "Back to services",
      error: "We could not send the request. Check your connection and try again.",
      validation: {
        name: "Enter your name.",
        email: "Enter a valid email.",
        packageId: "Select a package.",
        description: "Briefly describe your project.",
      },
    },
    footer: {
      description: "We build pages that turn visitors into customers.",
      copyright: "© CYBERTURA. All rights reserved.",
      services: "Services",
      order: "Request site",
    },
  },
};

export function getDictionary(locale?: string): Dictionary {
  return locale === "en" ? dictionaries.en : dictionaries.es;
}
