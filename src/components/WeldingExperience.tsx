import React, { useMemo, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Flame,
  Shield,
  Wrench,
  Ruler,
  Truck,
  CheckCircle2,
  Menu,
  X,
  SlidersHorizontal,
  Building2,
  Home,
} from 'lucide-react';

type Lang = 'en' | 'es';
type ProjectCategory = 'gates' | 'fences' | 'railings' | 'structural';
type FinishTier = 'primer' | 'powder' | 'ornamental';
type PropertyType = 'residential' | 'commercial';

const EASE_CRAFT = [0.22, 1, 0.36, 1] as const;
const SPRING_CRAFT = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.9,
};

// All verified HTTP 200 real documentary Unsplash metalwork & welding photography
const PHOTOS = {
  heroWelder:
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=82',
  shopFabrication:
    'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80',
  sparksClose:
    'https://images.unsplash.com/photo-1714504904786-b6732390b206?auto=format&fit=crop&w=1200&q=80',
  workbenchWeld:
    'https://images.unsplash.com/photo-1509770293056-483fcbd13e30?auto=format&fit=crop&w=1200&q=80',
  steelStairRailing:
    'https://images.unsplash.com/photo-1789955467276-ddae1ae8a542?auto=format&fit=crop&w=1200&q=80',
  structuralSparks:
    'https://images.unsplash.com/photo-1515588562968-3d1a385e4e4f?auto=format&fit=crop&w=1200&q=80',
};

const COPY = {
  en: {
    nav: {
      services: 'Services',
      estimator: 'Estimator',
      craft: 'Shop & Field',
      contact: 'Quote',
      callNow: '(713) 805-3909',
      bilingualBadge: 'Hablamos Español',
    },
    hero: {
      eyebrow: 'WALLER & GREATER HOUSTON METRO, TX',
      headlineA: 'Custom Ironwork &',
      headlineB: 'Structural Welding',
      headlineC: 'Built to Endure.',
      sub: 'Residential and commercial wrought-iron gates, custom metal fences, stair and balcony railings, structural metal fabrication, and mobile or in-shop welding out of Waller, Texas.',
      ctaPrimary: 'Estimate Your Project',
      ctaSecondary: 'Call (713) 805-3909',
      specBar: [
        { label: 'SHOP LOCATION', value: '34304 Rodeo Rd, Waller, TX' },
        { label: 'COVERAGE', value: 'Waller & Greater Houston' },
        { label: 'CAPABILITIES', value: 'In-Shop & Mobile Welding' },
        { label: 'LANGUAGES', value: 'English / Hablamos Español' },
      ],
    },
    services: {
      eyebrow: 'FABRICATION CAPABILITIES',
      title: 'Five core disciplines, fabricated from raw steel.',
      subtitle:
        'Every gate, railing, fence panel, and structural assembly is measured, cut, welded, and finished for residential properties and commercial job sites across Greater Houston.',
      items: [
        {
          id: 'gates',
          code: '01',
          name: 'Custom Wrought-Iron Gates',
          desc: 'Driveway entry gates, double-swing and sliding ranch or estate frames, pedestrian walk gates, and heavy-duty operator-ready hinge posts.',
          tags: ['Driveway & Estate', 'Walk Gates', 'Operator-Ready'],
          photo: PHOTOS.sparksClose,
          alt: 'Fabricator welding heavy steel gate frame with bright arc sparks',
        },
        {
          id: 'fences',
          code: '02',
          name: 'Custom Metal Fences',
          desc: 'Perimeter wrought-iron and tubular steel fencing engineered for property security, clean sightlines, and long-term weather durability.',
          tags: ['Perimeter Security', 'Ornamental Iron', 'Residential & Commercial'],
          photo: PHOTOS.shopFabrication,
          alt: 'Metal fabrication shop floor preparing steel fence sections',
        },
        {
          id: 'railings',
          code: '03',
          name: 'Stair & Balcony Railings',
          desc: 'Interior and exterior stair handrails, balcony guardrails, modern horizontal bar layouts, and classic vertical picket steelwork.',
          tags: ['Interior & Exterior', 'Balcony Guardrails', 'Custom Handrails'],
          photo: PHOTOS.steelStairRailing,
          alt: 'Architectural steel staircase and precision metal railing structure',
        },
        {
          id: 'structural',
          code: '04',
          name: 'Structural & Custom Fabrication',
          desc: 'Steel beams, columns, brackets, canopies, equipment frames, and custom commercial or residential metalwork built to project specs.',
          tags: ['Beams & Columns', 'Custom Frames', 'Commercial Ironwork'],
          photo: PHOTOS.structuralSparks,
          alt: 'Structural steel fabrication with glowing sparks in low light',
        },
        {
          id: 'mobile',
          code: '05',
          name: 'Mobile & In-Shop Welding',
          desc: 'Full fabrication at our Waller shop on Rodeo Rd plus mobile field welding for on-site installation, reinforcement, and metal repairs.',
          tags: ['Waller Shop', 'Mobile Rig', 'Field Repairs'],
          photo: PHOTOS.workbenchWeld,
          alt: 'Close-up of precision steel welding on shop workbench',
        },
      ],
    },
    estimator: {
      eyebrow: 'INTERACTIVE PLANNING TOOL',
      title: 'Ballpark Project Estimator',
      subtitle:
        'Adjust dimensions, property scope, and finish tier to preview a realistic planning range. Every final quote is confirmed after on-site measurement.',
      tabs: {
        gates: 'Iron Gates',
        fences: 'Metal Fences',
        railings: 'Railings',
        structural: 'Structural / Custom',
      },
      propertyLabel: 'Project Scope',
      residential: 'Residential',
      commercial: 'Commercial',
      sizeLabel: {
        gates: 'Gate Opening Width',
        fences: 'Total Fence Length',
        railings: 'Total Railing Run',
        structural: 'Estimated Fabrication Scope',
      },
      sizeUnit: {
        gates: 'ft wide',
        fences: 'linear ft',
        railings: 'linear ft',
        structural: 'shop/field hrs',
      },
      finishLabel: 'Finish & Detail Tier',
      finishes: {
        primer: {
          name: 'Shop Primer / Raw',
          note: 'Cleaned welds + rust-inhibitive industrial primer',
        },
        powder: {
          name: 'Heavy-Duty Paint / Coat',
          note: 'Full exterior-grade protective black or custom finish',
        },
        ornamental: {
          name: 'Custom Architectural',
          note: 'Heavy gauge framing, decorative scrollwork or modern slat detail',
        },
      },
      mobileAddon: 'Include mobile on-site welding / installation crew',
      rangeLabel: 'ESTIMATED PLANNING RANGE',
      disclaimer:
        'Planning range only — final pricing depends on steel gauge, site grade, concrete footings, and hardware. Zero-obligation quote after measurement.',
      applyBtn: 'Send This Estimate for a Quote',
    },
    process: {
      eyebrow: 'HOW WE WORK',
      title: 'Straightforward steelwork from measurement to final weld.',
      steps: [
        {
          num: '01',
          title: 'Site Measurement & Scope',
          desc: 'Share your dimensions or schedule a measurement in Waller or Greater Houston. We review openings, grade, and structural needs in English or Spanish.',
        },
        {
          num: '02',
          title: 'Shop Fabrication on Rodeo Rd',
          desc: 'We cut, fit, and weld heavy-gauge steel in our Waller shop with clean joints, proper alignment, and protective priming or coating.',
        },
        {
          num: '03',
          title: 'On-Site Installation & Field Welding',
          desc: 'Our mobile welding setup handles secure post setting, hinge alignment, structural tie-ins, and clean job-site handoff.',
        },
      ],
    },
    contact: {
      eyebrow: 'REQUEST A QUOTE',
      title: 'Talk directly with First Source Welding.',
      subtitle:
        'Call, email, or send your project details below. Residential homeowners, ranch properties, and commercial contractors across Waller and Greater Houston welcome.',
      directCards: {
        phoneLabel: 'CALL OR TEXT',
        emailLabel: 'EMAIL SPECS & PHOTOS',
        shopLabel: 'WALLER SHOP ADDRESS',
        areaLabel: 'SERVICE AREA',
        areaValue: 'Waller & Greater Houston Metro, TX',
      },
      form: {
        name: 'Your Name',
        namePh: 'Full name',
        phone: 'Phone Number',
        phonePh: '(713) 000-0000',
        service: 'Service Needed',
        serviceOptions: [
          'Custom Wrought-Iron Gate',
          'Custom Metal Fence',
          'Stair & Balcony Railings',
          'Structural / Custom Metal Fabrication',
          'Mobile / Shop Welding Repair',
        ],
        details: 'Project Dimensions, Location & Notes',
        detailsPh:
          'Tell us approximate width/length, residential or commercial site, and city (Waller, Cypress, Tomball, Katy, Houston, etc.)...',
        submit: 'Prepare Quote Request',
        submittedTitle: 'Quote Request Ready to Send',
        submittedBody:
          'Your project summary is formatted below. For the fastest response, call (713) 805-3909 or open your email app with one tap to send directly to 1stsourcewelding@gmail.com.',
        openEmail: 'Send via Email Now',
        callDirect: 'Call (713) 805-3909',
        reset: 'Edit Request',
      },
    },
    footer: {
      rights: 'First Source Welding — Waller & Greater Houston Metro, TX',
      tagline: 'Residential & Commercial Ironwork • Custom Fabrication • Mobile & Shop Welding',
      bilingual: 'English & Español',
    },
  },
  es: {
    nav: {
      services: 'Servicios',
      estimator: 'Estimador',
      craft: 'Taller y Campo',
      contact: 'Cotizar',
      callNow: '(713) 805-3909',
      bilingualBadge: 'English / Español',
    },
    hero: {
      eyebrow: 'WALLER Y ÁREA METROPOLITANA DE HOUSTON, TX',
      headlineA: 'Herrería a Medida y',
      headlineB: 'Soldadura Estructural',
      headlineC: 'Hecha para Durar.',
      sub: 'Portones de hierro forjado residenciales y comerciales, cercas metálicas a medida, barandales para escaleras y balcones, fabricación estructural y soldadura en taller o móvil desde Waller, Texas.',
      ctaPrimary: 'Estimar Mi Proyecto',
      ctaSecondary: 'Llamar (713) 805-3909',
      specBar: [
        { label: 'UBICACIÓN DEL TALLER', value: '34304 Rodeo Rd, Waller, TX' },
        { label: 'COBERTURA', value: 'Waller y Gran Houston' },
        { label: 'MODALIDAD', value: 'Taller y Soldadura Móvil' },
        { label: 'IDIOMAS', value: 'Hablamos Español / English' },
      ],
    },
    services: {
      eyebrow: 'CAPACIDADES DE FABRICACIÓN',
      title: 'Cinco especialidades fabricadas desde acero sólido.',
      subtitle:
        'Cada portón, barandal, cerca y estructura metálica se mide, corta, suelda y termina a la medida para propiedades residenciales y obras comerciales en el Gran Houston.',
      items: [
        {
          id: 'gates',
          code: '01',
          name: 'Portones de Hierro Forjado',
          desc: 'Portones de entrada para cocheras y ranchos, hojas abatibles o corredizos, puertas peatonales y postes reforzados listos para automatización.',
          tags: ['Entrada y Rancho', 'Puertas Peatonales', 'Listos para Motor'],
          photo: PHOTOS.sparksClose,
          alt: 'Soldador fabricando marco de acero para portón con chispas',
        },
        {
          id: 'fences',
          code: '02',
          name: 'Cercas Metálicas a Medida',
          desc: 'Cercas perimetrales de hierro forjado y acero tubular diseñadas para seguridad, buena visibilidad y resistencia a la intemperie.',
          tags: ['Seguridad Perimetral', 'Hierro Ornamental', 'Residencial y Comercial'],
          photo: PHOTOS.shopFabrication,
          alt: 'Taller de fabricación metálica preparando secciones de cerca de acero',
        },
        {
          id: 'railings',
          code: '03',
          name: 'Barandales de Escalera y Balcón',
          desc: 'Pasamanos interiores y exteriores, barandales de balcón, diseños modernos horizontales y herrería vertical clásica.',
          tags: ['Interior y Exterior', 'Balcones', 'Pasamanos a Medida'],
          photo: PHOTOS.steelStairRailing,
          alt: 'Escalera de acero arquitectónico y barandal metálico de precisión',
        },
        {
          id: 'structural',
          code: '04',
          name: 'Fabricación Estructural y Especial',
          desc: 'Vigas de acero, columnas, soportes, techumbres, marcos para equipo y herrería comercial o residencial según especificaciones.',
          tags: ['Vigas y Columnas', 'Marcos Especiales', 'Obra Comercial'],
          photo: PHOTOS.structuralSparks,
          alt: 'Fabricación de acero estructural con chispas de soldadura',
        },
        {
          id: 'mobile',
          code: '05',
          name: 'Soldadura Móvil y en Taller',
          desc: 'Fabricación completa en nuestro taller en Rodeo Rd en Waller y servicio móvil en sitio para instalación, refuerzos y reparaciones metálicas.',
          tags: ['Taller en Waller', 'Unidad Móvil', 'Reparaciones en Sitio'],
          photo: PHOTOS.workbenchWeld,
          alt: 'Detalle de soldadura de precisión en mesa de taller',
        },
      ],
    },
    estimator: {
      eyebrow: 'HERRAMIENTA DE PLANIFICACIÓN',
      title: 'Estimador Aproximado de Proyecto',
      subtitle:
        'Ajusta dimensiones, tipo de propiedad y nivel de acabado para ver un rango orientativo. Toda cotización final se confirma tras medir en sitio.',
      tabs: {
        gates: 'Portones',
        fences: 'Cercas',
        railings: 'Barandales',
        structural: 'Estructural',
      },
      propertyLabel: 'Tipo de Proyecto',
      residential: 'Residencial',
      commercial: 'Comercial',
      sizeLabel: {
        gates: 'Ancho del Portón',
        fences: 'Largo Total de Cerca',
        railings: 'Largo Total de Barandal',
        structural: 'Alcance Estimado de Fabricación',
      },
      sizeUnit: {
        gates: 'pies ancho',
        fences: 'pies lineales',
        railings: 'pies lineales',
        structural: 'hrs taller/campo',
      },
      finishLabel: 'Nivel de Acabado y Detalle',
      finishes: {
        primer: {
          name: 'Primer Industrial / Base',
          note: 'Soldaduras limpias + primer anticorrosivo industrial',
        },
        powder: {
          name: 'Pintura / Recubrimiento Exterior',
          note: 'Acabado protector negro o color especial para intemperie',
        },
        ornamental: {
          name: 'Arquitectónico a Medida',
          note: 'Calibre pesado, herrería decorativa o diseño moderno de precisión',
        },
      },
      mobileAddon: 'Incluir instalación y soldadura móvil en sitio',
      rangeLabel: 'RANGO ORIENTATIVO ESTIMADO',
      disclaimer:
        'Solo rango de planificación: el precio final depende del calibre de acero, nivelación del terreno, concreto y herrajes. Cotización sin compromiso tras medición.',
      applyBtn: 'Enviar Este Estimado para Cotizar',
    },
    process: {
      eyebrow: 'CÓMO TRABAJAMOS',
      title: 'Herrería clara desde la medición hasta la soldadura final.',
      steps: [
        {
          num: '01',
          title: 'Medición y Alcance en Sitio',
          desc: 'Comparte tus medidas o agenda una visita en Waller o el Gran Houston. Revisamos claros, terreno y requerimientos en español o inglés.',
        },
        {
          num: '02',
          title: 'Fabricación en Taller (Rodeo Rd)',
          desc: 'Cortamos, cuadramos y soldamos acero resistente en nuestro taller de Waller con uniones limpias y acabado protector.',
        },
        {
          num: '03',
          title: 'Instalación y Soldadura en Campo',
          desc: 'Nuestro equipo móvil realiza fijación de postes, alineación de bisagras, uniones estructurales y entrega limpia en obra.',
        },
      ],
    },
    contact: {
      eyebrow: 'SOLICITA TU COTIZACIÓN',
      title: 'Habla directo con First Source Welding.',
      subtitle:
        'Llámanos, envía correo o llena los detalles de tu proyecto abajo. Atendemos casas, ranchos y contratistas comerciales en Waller y el Gran Houston.',
      directCards: {
        phoneLabel: 'LLAMAR O MENSAJE',
        emailLabel: 'ENVIAR PLANOS O FOTOS',
        shopLabel: 'DIRECCIÓN DEL TALLER',
        areaLabel: 'ÁREA DE SERVICIO',
        areaValue: 'Waller y Gran Houston, TX',
      },
      form: {
        name: 'Tu Nombre',
        namePh: 'Nombre completo',
        phone: 'Teléfono',
        phonePh: '(713) 000-0000',
        service: 'Servicio Requerido',
        serviceOptions: [
          'Portón de Hierro Forjado',
          'Cerca Metálica a Medida',
          'Barandales de Escalera / Balcón',
          'Fabricación Estructural / Especial',
          'Soldadura Móvil o Reparación',
        ],
        details: 'Medidas, Ubicación y Detalles del Proyecto',
        detailsPh:
          'Indica medidas aproximadas, si es residencial o comercial, y ciudad (Waller, Cypress, Tomball, Katy, Houston, etc.)...',
        submit: 'Preparar Solicitud de Cotización',
        submittedTitle: 'Solicitud Lista para Enviar',
        submittedBody:
          'Tu resumen de proyecto está listo. Para respuesta más rápida llama al (713) 805-3909 o abre tu correo con un clic para enviarlo a 1stsourcewelding@gmail.com.',
        openEmail: 'Enviar por Correo Ahora',
        callDirect: 'Llamar (713) 805-3909',
        reset: 'Editar Solicitud',
      },
    },
    footer: {
      rights: 'First Source Welding — Waller y Gran Houston, TX',
      tagline: 'Herrería Residencial y Comercial • Fabricación a Medida • Soldadura Móvil y en Taller',
      bilingual: 'Hablamos Español & English',
    },
  },
} as const;

const SLIDER_BOUNDS: Record<ProjectCategory, { min: number; max: number; step: number; defaultVal: number }> = {
  gates: { min: 4, max: 24, step: 1, defaultVal: 12 },
  fences: { min: 20, max: 300, step: 10, defaultVal: 80 },
  railings: { min: 8, max: 120, step: 2, defaultVal: 24 },
  structural: { min: 4, max: 60, step: 2, defaultVal: 16 },
};

export default function WeldingExperience() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estimator state
  const [category, setCategory] = useState<ProjectCategory>('gates');
  const [propertyType, setPropertyType] = useState<PropertyType>('residential');
  const [sizeValue, setSizeValue] = useState<number>(SLIDER_BOUNDS.gates.defaultVal);
  const [finish, setFinish] = useState<FinishTier>('powder');
  const [includeMobileInstall, setIncludeMobileInstall] = useState<boolean>(true);

  // Contact form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceIndex, setServiceIndex] = useState(0);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];

  const handleCategoryChange = (next: ProjectCategory) => {
    setCategory(next);
    setSizeValue(SLIDER_BOUNDS[next].defaultVal);
  };

  // Transparent planning-range math (ballpark only, clearly labeled)
  const estimate = useMemo(() => {
    const finishMultiplier = finish === 'primer' ? 1 : finish === 'powder' ? 1.18 : 1.38;
    const scopeMultiplier = propertyType === 'commercial' ? 1.15 : 1;
    let baseLow = 0;
    let baseHigh = 0;

    if (category === 'gates') {
      baseLow = 950 + sizeValue * 165;
      baseHigh = 1350 + sizeValue * 235;
    } else if (category === 'fences') {
      baseLow = sizeValue * 48;
      baseHigh = sizeValue * 72;
    } else if (category === 'railings') {
      baseLow = 450 + sizeValue * 85;
      baseHigh = 650 + sizeValue * 125;
    } else {
      baseLow = sizeValue * 115 + 350;
      baseHigh = sizeValue * 165 + 600;
    }

    const installAddLow = includeMobileInstall ? 320 : 0;
    const installAddHigh = includeMobileInstall ? 580 : 0;

    const low = Math.round((baseLow * finishMultiplier * scopeMultiplier + installAddLow) / 50) * 50;
    const high = Math.round((baseHigh * finishMultiplier * scopeMultiplier + installAddHigh) / 50) * 50;
    return { low, high };
  }, [category, propertyType, sizeValue, finish, includeMobileInstall]);

  const handleApplyEstimate = () => {
    const catToIdx: Record<ProjectCategory, number> = {
      gates: 0,
      fences: 1,
      railings: 2,
      structural: 3,
    };
    setServiceIndex(catToIdx[category]);
    const finishName = t.estimator.finishes[finish].name;
    const scopeLabel = propertyType === 'residential' ? t.estimator.residential : t.estimator.commercial;
    const unit = t.estimator.sizeUnit[category];
    const installNote = includeMobileInstall
      ? lang === 'en'
        ? 'Includes on-site installation/mobile welding'
        : 'Incluye instalación y soldadura móvil en sitio'
      : lang === 'en'
      ? 'Shop fabrication / pickup'
      : 'Fabricación en taller';

    const summary =
      lang === 'en'
        ? `Ballpark Estimator Summary: ${t.estimator.tabs[category]} (${scopeLabel}) — ${sizeValue} ${unit}, ${finishName}. ${installNote}. Planning range: $${estimate.low.toLocaleString()} – $${estimate.high.toLocaleString()}.`
        : `Resumen del Estimador: ${t.estimator.tabs[category]} (${scopeLabel}) — ${sizeValue} ${unit}, ${finishName}. ${installNote}. Rango orientativo: $${estimate.low.toLocaleString()} – $${estimate.high.toLocaleString()}.`;

    setDetails(summary);
    setSubmitted(false);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const mailtoHref = useMemo(() => {
    const selectedService = t.contact.form.serviceOptions[serviceIndex] ?? t.contact.form.serviceOptions[0];
    const subject = encodeURIComponent(`Quote Request — ${selectedService} (${name || 'Website Inquiry'})`);
    const body = encodeURIComponent(
      `Name: ${name || 'Not provided'}\nPhone: ${phone || 'Not provided'}\nService: ${selectedService}\n\nProject Details:\n${details || 'Please contact me to discuss measurements and pricing.'}`
    );
    return `mailto:1stsourcewelding@gmail.com?subject=${subject}&body=${body}`;
  }, [name, phone, serviceIndex, details, t]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const bounds = SLIDER_BOUNDS[category];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0b0c0e] text-zinc-100 forge-grid">
        {/* Sticky Forged Header */}
        <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0b0c0e]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
            <a href="#top" className="group flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e87a24]/40 bg-[#e87a24]/15 text-[#e87a24] transition-transform duration-200 group-hover:scale-105">
                <Flame className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <span className="font-display block text-base font-bold tracking-tight text-white sm:text-lg">
                  FIRST SOURCE WELDING
                </span>
                <span className="font-mono-spec block text-[10px] tracking-[0.16em] text-zinc-400">
                  WALLER • HOUSTON, TX
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-300 md:flex">
              <a href="#services" className="transition-colors duration-150 hover:text-white">
                {t.nav.services}
              </a>
              <a href="#estimator" className="transition-colors duration-150 hover:text-white">
                {t.nav.estimator}
              </a>
              <a href="#process" className="transition-colors duration-150 hover:text-white">
                {t.nav.craft}
              </a>
              <a href="#contact" className="transition-colors duration-150 hover:text-white">
                {t.nav.contact}
              </a>
            </nav>

            {/* Right Controls: EN/ES Spring Switcher + Phone CTA */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div
                role="group"
                aria-label="Language switcher"
                className="relative inline-flex items-center rounded-full border border-white/10 bg-[#14171d] p-0.5"
              >
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={active}
                      className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors duration-150 ${
                        active ? 'text-[#0b0c0e]' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING_CRAFT}
                          className="absolute inset-0 -z-10 rounded-full bg-[#e87a24]"
                        />
                      )}
                      {code.toUpperCase()}
                    </button>
                  );
                })}
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href="tel:+17138053909"
                className="hidden items-center gap-2 rounded-lg bg-[#e87a24] px-3.5 py-2 text-xs font-semibold text-[#0b0c0e] transition-colors duration-150 hover:bg-[#f59e0b] sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5" />
                {t.nav.callNow}
              </motion.a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#14171d] text-zinc-200 md:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_CRAFT }}
                className="border-t border-white/10 bg-[#101216] px-4 py-4 md:hidden"
              >
                <div className="flex flex-col gap-3 text-sm font-medium text-zinc-200">
                  <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.services}
                  </a>
                  <a href="#estimator" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.estimator}
                  </a>
                  <a href="#process" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.craft}
                  </a>
                  <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                    {t.nav.contact}
                  </a>
                  <a
                    href="tel:+17138053909"
                    className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#e87a24] px-4 py-2.5 text-sm font-semibold text-[#0b0c0e]"
                  >
                    <Phone className="h-4 w-4" />
                    {t.nav.callNow}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* HERO */}
        <main id="top">
          <section className="relative overflow-hidden border-b border-white/[0.08]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_CRAFT }}
                className="lg:col-span-7"
              >
                <div className="mb-5 inline-flex flex-wrap items-center gap-2">
                  <span className="font-mono-spec inline-flex items-center gap-2 rounded-full border border-[#e87a24]/35 bg-[#e87a24]/10 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-[#f59e0b]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e87a24]" />
                    {t.hero.eyebrow}
                  </span>
                  <span className="font-mono-spec rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] tracking-wider text-zinc-300">
                    {t.nav.bilingualBadge}
                  </span>
                </div>

                <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                  {t.hero.headlineA} <span className="text-[#e87a24]">{t.hero.headlineB}</span>{' '}
                  {t.hero.headlineC}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {t.hero.sub}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href="#estimator"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e87a24] px-6 py-3.5 text-sm font-semibold text-[#0b0c0e] shadow-[0_0_28px_-6px_rgba(232,122,36,0.55)] transition-colors duration-150 hover:bg-[#f59e0b]"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                    {t.hero.ctaPrimary}
                  </motion.a>
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href="tel:+17138053909"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#14171d] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/30 hover:bg-[#1b1f27]"
                  >
                    <Phone className="h-4 w-4 text-[#e87a24]" />
                    {t.hero.ctaSecondary}
                  </motion.a>
                </div>
              </motion.div>

              {/* Documentary Hero Photo Frame */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE_CRAFT }}
                className="lg:col-span-5"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121418]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={PHOTOS.heroWelder}
                      alt="Welder fabricating steel with glowing arc sparks in workshop"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      loading="eager"
                    />
                  </div>
                  <div className="border-t border-white/10 bg-[#121418]/95 px-4 py-3.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono-spec text-zinc-400">34304 RODEO RD • WALLER, TX 77484</span>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1 font-semibold text-[#f59e0b] hover:underline"
                      >
                        {t.nav.contact}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Verified Business Facts Bar */}
            <div className="border-t border-white/[0.08] bg-[#101216]/85">
              <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {t.hero.specBar.map((item) => (
                  <div key={item.label} className="px-4 py-4 sm:px-6">
                    <div className="font-mono-spec text-[10px] tracking-[0.16em] text-zinc-500">
                      {item.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-zinc-100">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section id="services" className="border-b border-white/[0.08] py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: EASE_CRAFT }}
                className="max-w-3xl"
              >
                <span className="font-mono-spec text-xs font-semibold tracking-[0.16em] text-[#e87a24]">
                  {t.services.eyebrow}
                </span>
                <h2 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.services.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-400">{t.services.subtitle}</p>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {t.services.items.map((srv, idx) => (
                  <motion.article
                    key={srv.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE_CRAFT }}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#121418] transition-colors duration-200 hover:border-[#e87a24]/40 ${
                      idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div className={`overflow-hidden bg-[#0e1014] ${idx === 0 ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
                      <img
                        src={srv.photo}
                        alt={srv.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-spec text-xs font-semibold text-[#e87a24]">
                          SPEC // {srv.code}
                        </span>
                        <Wrench className="h-4 w-4 text-zinc-500 transition-colors duration-200 group-hover:text-[#e87a24]" />
                      </div>
                      <h3 className="font-display mt-2.5 text-xl font-bold text-white">{srv.name}</h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">{srv.desc}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {srv.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-spec rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* INTERACTIVE ESTIMATOR WITH NUMBERFLOW */}
          <section id="estimator" className="border-b border-white/[0.08] bg-[#0e1014]/90 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: EASE_CRAFT }}
                className="max-w-3xl"
              >
                <span className="font-mono-spec text-xs font-semibold tracking-[0.16em] text-[#e87a24]">
                  {t.estimator.eyebrow}
                </span>
                <h2 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.estimator.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-400">{t.estimator.subtitle}</p>
              </motion.div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Controls */}
                <div className="rounded-2xl border border-white/10 bg-[#121418] p-5 sm:p-7 lg:col-span-7">
                  {/* Category Tabs with shared layoutId spring */}
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/[0.08] bg-[#0b0c0e] p-1.5 sm:grid-cols-4">
                    {(['gates', 'fences', 'railings', 'structural'] as const).map((cat) => {
                      const active = category === cat;
                      return (
                        <motion.button
                          key={cat}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => handleCategoryChange(cat)}
                          className={`relative z-10 cursor-pointer rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                            active ? 'text-[#0b0c0e]' : 'text-zinc-400 hover:text-zinc-100'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="estimator-tab"
                              transition={SPRING_CRAFT}
                              className="absolute inset-0 -z-10 rounded-lg bg-[#e87a24]"
                            />
                          )}
                          {t.estimator.tabs[cat]}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Residential vs Commercial */}
                  <div className="mt-6">
                    <span className="font-mono-spec block text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      {t.estimator.propertyLabel}
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-3">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPropertyType('residential')}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-150 ${
                          propertyType === 'residential'
                            ? 'border-[#e87a24] bg-[#e87a24]/15 text-white'
                            : 'border-white/10 bg-[#171a20] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                        }`}
                      >
                        <Home className="h-4 w-4 text-[#e87a24]" />
                        {t.estimator.residential}
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPropertyType('commercial')}
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-150 ${
                          propertyType === 'commercial'
                            ? 'border-[#e87a24] bg-[#e87a24]/15 text-white'
                            : 'border-white/10 bg-[#171a20] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                        }`}
                      >
                        <Building2 className="h-4 w-4 text-[#e87a24]" />
                        {t.estimator.commercial}
                      </motion.button>
                    </div>
                  </div>

                  {/* Dimension Slider */}
                  <div className="mt-6">
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="size-slider"
                        className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-zinc-400"
                      >
                        {t.estimator.sizeLabel[category]}
                      </label>
                      <div className="font-display flex items-baseline gap-1.5 text-xl font-bold text-white">
                        <NumberFlow value={sizeValue} />
                        <span className="font-mono-spec text-xs font-normal text-zinc-400">
                          {t.estimator.sizeUnit[category]}
                        </span>
                      </div>
                    </div>
                    <input
                      id="size-slider"
                      type="range"
                      min={bounds.min}
                      max={bounds.max}
                      step={bounds.step}
                      value={sizeValue}
                      onChange={(e) => setSizeValue(Number(e.target.value))}
                      className="steel-slider mt-3"
                    />
                    <div className="font-mono-spec mt-1.5 flex justify-between text-[11px] text-zinc-500">
                      <span>
                        {bounds.min} {t.estimator.sizeUnit[category]}
                      </span>
                      <span>
                        {bounds.max} {t.estimator.sizeUnit[category]}
                      </span>
                    </div>
                  </div>

                  {/* Finish Tier */}
                  <div className="mt-6">
                    <span className="font-mono-spec block text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                      {t.estimator.finishLabel}
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(['primer', 'powder', 'ornamental'] as const).map((tier) => {
                        const active = finish === tier;
                        return (
                          <motion.button
                            key={tier}
                            type="button"
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setFinish(tier)}
                            className={`cursor-pointer rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                              active
                                ? 'border-[#e87a24] bg-[#e87a24]/15'
                                : 'border-white/10 bg-[#171a20] hover:border-white/20'
                            }`}
                          >
                            <div className="text-sm font-semibold text-white">
                              {t.estimator.finishes[tier].name}
                            </div>
                            <div className="mt-1 text-xs leading-snug text-zinc-400">
                              {t.estimator.finishes[tier].note}
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobile On-Site Welding Toggle */}
                  <label className="mt-6 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#171a20] px-4 py-3.5">
                    <span className="flex items-center gap-3 text-sm font-medium text-zinc-200">
                      <Truck className="h-4 w-4 shrink-0 text-[#e87a24]" />
                      {t.estimator.mobileAddon}
                    </span>
                    <input
                      type="checkbox"
                      checked={includeMobileInstall}
                      onChange={(e) => setIncludeMobileInstall(e.target.checked)}
                      className="h-4 w-4 accent-[#e87a24]"
                    />
                  </label>
                </div>

                {/* Right Live NumberFlow Output Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#e87a24]/35 bg-gradient-to-b from-[#171b22] to-[#111318] p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-spec text-[11px] font-semibold tracking-[0.16em] text-[#f59e0b]">
                        {t.estimator.rangeLabel}
                      </span>
                      <Shield className="h-4 w-4 text-[#e87a24]" />
                    </div>

                    <div className="mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      <NumberFlow
                        value={estimate.low}
                        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      />
                      <span className="text-2xl font-normal text-zinc-500">–</span>
                      <NumberFlow
                        value={estimate.high}
                        format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      />
                    </div>

                    <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-zinc-300">
                      <div className="flex justify-between gap-2">
                        <span className="text-zinc-400">{t.estimator.propertyLabel}</span>
                        <span className="font-medium text-white">
                          {propertyType === 'residential'
                            ? t.estimator.residential
                            : t.estimator.commercial}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-zinc-400">{t.estimator.sizeLabel[category]}</span>
                        <span className="font-mono-spec font-medium text-white">
                          {sizeValue} {t.estimator.sizeUnit[category]}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-zinc-400">{t.estimator.finishLabel}</span>
                        <span className="font-medium text-white">{t.estimator.finishes[finish].name}</span>
                      </div>
                    </div>

                    <p className="mt-5 rounded-xl border border-white/[0.08] bg-[#0b0c0e]/70 p-3.5 text-xs leading-relaxed text-zinc-400">
                      {t.estimator.disclaimer}
                    </p>
                  </div>

                  <div className="mt-7 space-y-3">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={handleApplyEstimate}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#e87a24] px-5 py-3.5 text-sm font-semibold text-[#0b0c0e] transition-colors duration-150 hover:bg-[#f59e0b]"
                    >
                      {t.estimator.applyBtn}
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.button>
                    <a
                      href="tel:+17138053909"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-150 hover:bg-white/[0.07]"
                    >
                      <Phone className="h-4 w-4 text-[#e87a24]" />
                      (713) 805-3909
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PROCESS */}
          <section id="process" className="border-b border-white/[0.08] py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: EASE_CRAFT }}
                className="max-w-3xl"
              >
                <span className="font-mono-spec text-xs font-semibold tracking-[0.16em] text-[#e87a24]">
                  {t.process.eyebrow}
                </span>
                <h2 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {t.process.title}
                </h2>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {t.process.steps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: i * 0.08, ease: EASE_CRAFT }}
                    className="rounded-2xl border border-white/[0.09] bg-[#121418] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-spec text-2xl font-bold text-[#e87a24]">{step.num}</span>
                      <Ruler className="h-4 w-4 text-zinc-500" />
                    </div>
                    <h3 className="font-display mt-4 text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CONTACT & QUOTE FORM */}
          <section id="contact" className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Direct Verified Contact Info */}
                <div className="lg:col-span-5">
                  <span className="font-mono-spec text-xs font-semibold tracking-[0.16em] text-[#e87a24]">
                    {t.contact.eyebrow}
                  </span>
                  <h2 className="font-display mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-400">{t.contact.subtitle}</p>

                  <div className="mt-8 space-y-3.5">
                    <a
                      href="tel:+17138053909"
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121418] p-4 transition-colors duration-150 hover:border-[#e87a24]/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e87a24]/15 text-[#e87a24]">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-mono-spec text-[10px] tracking-[0.14em] text-zinc-500">
                          {t.contact.directCards.phoneLabel}
                        </div>
                        <div className="text-base font-semibold text-white">(713) 805-3909</div>
                      </div>
                    </a>

                    <a
                      href="mailto:1stsourcewelding@gmail.com"
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121418] p-4 transition-colors duration-150 hover:border-[#e87a24]/50"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e87a24]/15 text-[#e87a24]">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono-spec text-[10px] tracking-[0.14em] text-zinc-500">
                          {t.contact.directCards.emailLabel}
                        </div>
                        <div className="truncate text-base font-semibold text-white">
                          1stsourcewelding@gmail.com
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#121418] p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-[#e87a24]">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-mono-spec text-[10px] tracking-[0.14em] text-zinc-500">
                          {t.contact.directCards.shopLabel}
                        </div>
                        <div className="text-sm font-semibold text-white">
                          34304 Rodeo Rd, Waller, TX 77484
                        </div>
                        <div className="text-xs text-zinc-400">{t.contact.directCards.areaValue}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Quote Form */}
                <div className="rounded-2xl border border-white/10 bg-[#121418] p-6 sm:p-8 lg:col-span-7">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="confirmed"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28, ease: EASE_CRAFT }}
                        className="flex h-full flex-col justify-center py-4"
                      >
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <h3 className="font-display mt-4 text-2xl font-bold text-white">
                          {t.contact.form.submittedTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                          {t.contact.form.submittedBody}
                        </p>

                        <div className="mt-5 rounded-xl border border-white/10 bg-[#0b0c0e] p-4 text-xs leading-relaxed text-zinc-300">
                          <div>
                            <strong className="text-white">{t.contact.form.name}:</strong>{' '}
                            {name || '—'}
                          </div>
                          <div>
                            <strong className="text-white">{t.contact.form.phone}:</strong>{' '}
                            {phone || '—'}
                          </div>
                          <div>
                            <strong className="text-white">{t.contact.form.service}:</strong>{' '}
                            {t.contact.form.serviceOptions[serviceIndex]}
                          </div>
                          {details && <div className="mt-2 text-zinc-400">{details}</div>}
                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                          <motion.a
                            whileTap={{ scale: 0.97 }}
                            href={mailtoHref}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#e87a24] px-5 py-3 text-sm font-semibold text-[#0b0c0e] hover:bg-[#f59e0b]"
                          >
                            <Mail className="h-4 w-4" />
                            {t.contact.form.openEmail}
                          </motion.a>
                          <motion.a
                            whileTap={{ scale: 0.97 }}
                            href="tel:+17138053909"
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.08]"
                          >
                            <Phone className="h-4 w-4 text-[#e87a24]" />
                            {t.contact.form.callDirect}
                          </motion.a>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="mt-4 cursor-pointer self-start text-xs font-medium text-zinc-400 underline underline-offset-4 hover:text-zinc-200"
                        >
                          {t.contact.form.reset}
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.28, ease: EASE_CRAFT }}
                        onSubmit={handleFormSubmit}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="quote-name"
                              className="font-mono-spec block text-[11px] uppercase tracking-[0.12em] text-zinc-400"
                            >
                              {t.contact.form.name}
                            </label>
                            <input
                              id="quote-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder={t.contact.form.namePh}
                              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b0c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#e87a24] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="quote-phone"
                              className="font-mono-spec block text-[11px] uppercase tracking-[0.12em] text-zinc-400"
                            >
                              {t.contact.form.phone}
                            </label>
                            <input
                              id="quote-phone"
                              type="tel"
                              required
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder={t.contact.form.phonePh}
                              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b0c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#e87a24] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-service"
                            className="font-mono-spec block text-[11px] uppercase tracking-[0.12em] text-zinc-400"
                          >
                            {t.contact.form.service}
                          </label>
                          <select
                            id="quote-service"
                            value={serviceIndex}
                            onChange={(e) => setServiceIndex(Number(e.target.value))}
                            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b0c0e] px-3.5 py-2.5 text-sm text-white focus:border-[#e87a24] focus:outline-none"
                          >
                            {t.contact.form.serviceOptions.map((opt, idx) => (
                              <option key={opt} value={idx}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="quote-details"
                            className="font-mono-spec block text-[11px] uppercase tracking-[0.12em] text-zinc-400"
                          >
                            {t.contact.form.details}
                          </label>
                          <textarea
                            id="quote-details"
                            rows={4}
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder={t.contact.form.detailsPh}
                            className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0b0c0e] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#e87a24] focus:outline-none"
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileTap={{ scale: 0.97 }}
                          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#e87a24] px-6 py-3.5 text-sm font-semibold text-[#0b0c0e] transition-colors duration-150 hover:bg-[#f59e0b]"
                        >
                          {t.contact.form.submit}
                          <ArrowUpRight className="h-4 w-4" />
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.08] bg-[#090a0c] py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <div className="font-display text-sm font-bold text-white">{t.footer.rights}</div>
              <div className="mt-1 text-xs text-zinc-400">{t.footer.tagline}</div>
            </div>
            <div className="font-mono-spec flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span>34304 Rodeo Rd, Waller, TX 77484</span>
              <a href="tel:+17138053909" className="text-[#f59e0b] hover:underline">
                (713) 805-3909
              </a>
              <span>{t.footer.bilingual}</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
