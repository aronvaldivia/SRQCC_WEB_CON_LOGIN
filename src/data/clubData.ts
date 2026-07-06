import { FeatureCard, NavItem, BungalowOption, ExperienceItem, GalleryItem } from '../types';

/**
 * =========================================================================
 * CONFIGURACIÓN DE IMÁGENES DEL CLUB POR URL
 * =========================================================================
 * Todas las imágenes del club funcion mediante URLs externas (HTTPS).
 * Puedes reemplazar fácilmente cualquier imagen cambiando el enlace por la URL
 * de tu propia imagen alojada en la web (ej: 'https://midominio.com/mi-imagen.jpg').
 */

// Logo del Club Campestre (Insignia / Escudo)
export const CLUB_LOGO_URL: string =
  'https://mcusercontent.com/17635adc15e4488859eb5650d/images/35af6c8d-ecb3-034e-e28a-be36da2540b7.png';

// Imagen Principal Panorámica del Banner (Hero)
export const HERO_IMAGE: string =
  'https://mcusercontent.com/17635adc15e4488859eb5650d/images/ae4718cc-e3e0-11a9-e9d9-2b369ae62cc9.png';

// Imagen de Bungalows & Cabañas en la Naturaleza
export const BUNGALOW_IMAGE: string =
  'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80';

// Imagen de Torneos Deportivos & Canchas
export const TENNIS_IMAGE: string =
  'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=80';

// Imagen de Restaurante Gourmet & Cava
export const DINING_IMAGE: string =
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80';

// Imagen de Piscina Semiolímpica & Oasis
export const POOL_IMAGE: string =
  'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80';

// Imagen de Eventos Sociales & Noches de Gala
export const EVENTS_IMAGE: string =
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80';

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'servicios', label: 'Servicios', href: '#bienvenida' },
  { id: 'experiencias', label: 'Experiencias', href: '#experiencias' },
  { id: 'galeria', label: 'Galería', href: '#galeria' },
  { id: 'pago-en-linea', label: 'Pago en línea', href: '#' },
  { id: 'informacion-institucional', label: 'Información Institucional', href: '#institucional' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
];

export const WELCOME_FEATURES: FeatureCard[] = [
  {
    id: 'naturaleza',
    category: 'naturaleza',
    icon: '🌳',
    title: 'Naturaleza',
    subtitle: 'Respiro y tranquilidad',
    description: 'Más de 15 hectáreas de jardines botánicos, senderos arbolados y áreas verdes diseñadas para desconectar de la ciudad y conectar con la frescura natural.',
    highlights: ['Jardines privados', 'Senderos para caminata', 'Laguna natural', 'Zona de picnic reservada'],
  },
  {
    id: 'deportes',
    category: 'deportes',
    icon: '🎾',
    title: 'Deportes',
    subtitle: 'Alto rendimiento y recreación',
    description: 'Instalaciones deportivas de estándar internacional para todas las edades. Canchas de arcilla, piscina temperada olímpica y centro fitness.',
    highlights: ['Canchas de tenis de arcilla', 'Piscina semiolímpica temperada', 'Canchas de futbol 11 y 7', 'Gimnasio con trainer'],
  },
  {
    id: 'comunidad',
    category: 'comunidad',
    icon: '👨‍👩‍👧',
    title: 'Comunidad',
    subtitle: 'Momentos inolvidables',
    description: 'Un entorno social exclusivo donde crear lazos perdurables. Actividades culturales, talleres infantiles, gastronomía premium y eventos familiares.',
    highlights: ['Club House y Restaurante', 'Eventos temáticos de fin de semana', 'Talleres infantiles & Nursery', 'Salones VIP privados'],
  },
  {
    id: 'seguridad',
    category: 'seguridad',
    icon: '🛡',
    title: 'Seguridad',
    subtitle: 'Tranquilidad 24/7',
    description: 'Perímetro inteligente con control de acceso biométrico, vigilancia integral y protocolos rigurosos para que tu familia disfrute en libertad.',
    highlights: ['Acceso controlado 24 horas', 'Monitoreo HD en áreas comunes', 'Personal médico de emergencia', 'Estacionamiento seguro'],
  },
];

export const BUNGALOWS: BungalowOption[] = [
  {
    id: 'bungalow-villa',
    name: 'Bungalow Villa Bosque',
    capacity: 'Hasta 6 personas (2 habitaciones, terraza privada)',
    description: 'Elegante bungalow rodeado de pinos con vista a los jardines principales. Cuenta con chimenea, kitchenet equipado y jacuzzi en la terraza.',
    pricePerNight: 'S/ 480 / noche',
    features: ['Wi-Fi de alta velocidad', 'Chimenea a leña', 'Terraza con parrilla', 'Servicio a la habitación', 'Desayuno buffet incluido'],
    image: BUNGALOW_IMAGE,
  },
  {
    id: 'bungalow-suite',
    name: 'Suite Master Campestre',
    capacity: 'Ideal para parejas (1 King Size)',
    description: 'Refugio romántico con ventanales de piso a techo, acabados en madera fina y acceso directo al spa y piscina climatizada.',
    pricePerNight: 'S/ 350 / noche',
    features: ['Jacuzzi con hidromasaje', 'Minibar gourmet', 'Vista panorámica al valle', 'Late checkout preferencial'],
    image: BUNGALOW_IMAGE,
  },
  {
    id: 'bungalow-familiar',
    name: 'Cabaña Familiar Panorámica',
    capacity: 'Hasta 10 personas (3 niveles, 4 habitaciones)',
    description: 'Amplia residencia para toda la familia extendida. Cuenta con sala de estar espaciosa, zona de fogata privada y área de juegos.',
    pricePerNight: 'S/ 820 / noche',
    features: ['Zona de fogata privada', 'Parrilla BBQ profesional', 'Comedor para 12 personas', 'Acceso preferencial a canchas'],
    image: BUNGALOW_IMAGE,
  },
];

export const CLUB_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-eventos-sociales',
    title: 'Eventos Sociales & Galas',
    category: 'social',
    categoryLabel: 'Eventos Sociales',
    icon: '✨',
    description: 'Noches de gala en la terraza principal con música en vivo, coctelería de autor y la compañía más selecta.',
    image: EVENTS_IMAGE,
    schedule: 'Viernes y Sábados a partir de las 8:00 PM',
    location: 'Terraces Club House & Salón Real',
    highlights: ['Coctelería de autor', 'Música acústica & DJ set', 'Ambiente privado exclusivo', 'Catering gourmet'],
  },
  {
    id: 'exp-torneos-deportivos',
    title: 'Torneos Deportivos VIP',
    category: 'deportes',
    categoryLabel: 'Torneos Deportivos',
    icon: '🏆',
    description: 'Competencias de tenis de arcilla, torneos de golf y campeonatos interclubes para todos los niveles.',
    image: TENNIS_IMAGE,
    schedule: 'Sábados y Domingos de 8:00 AM a 2:00 PM',
    location: 'Canchas de Arcilla & Complex Deportivo',
    highlights: ['Arbitraje profesional', 'Premios y trofeos exclusivos', 'Lounge VIP para espectadores', 'Clínicas de perfeccionamiento'],
  },
  {
    id: 'exp-actividades-infantiles',
    title: 'Actividades Infantiles',
    category: 'infantil',
    categoryLabel: 'Actividades Infantiles',
    icon: '🎨',
    description: 'Talleres de arte, mini exploradores botánicos y torneos de juegos de campo guiados por educadores.',
    image: BUNGALOW_IMAGE,
    schedule: 'Sábados y Domingos de 10:00 AM a 4:00 PM',
    location: 'Zona Kids & Parque Botánico',
    highlights: ['Monitores pedagógicos', 'Talleres de pintura al aire libre', 'Búsqueda del tesoro', 'Snacks saludables incluidos'],
  },
  {
    id: 'exp-piscina-spa',
    title: 'Piscina & Oasis Climatizado',
    category: 'piscina',
    categoryLabel: 'Piscina & Relax',
    icon: '🏊‍♂️',
    description: 'Piscina semiolímpica temperada, solárium de teca, hidromasaje y servicio de atención directa en repostería y bebidas.',
    image: POOL_IMAGE,
    schedule: 'Todos los días de 7:00 AM a 8:00 PM',
    location: 'Complejo Acuático Principal',
    highlights: ['Agua temperada a 28°C', 'Cabañas privadas de sol', 'Toallas y vestidores VIP', 'Bar acuático con licuados frescos'],
  },
  {
    id: 'exp-restaurante-gourmet',
    title: 'Restaurante Gourmet & Cava',
    category: 'restaurante',
    categoryLabel: 'Gastronomía Premium',
    icon: '🍷',
    description: 'Propuesta gastronómica internacional basada en insumos orgánicos locales y maridaje de cava privada.',
    image: DINING_IMAGE,
    schedule: 'Martes a Domingo de 12:30 PM a 11:00 PM',
    location: 'Restaurante Las Palmas',
    highlights: ['Chef ejecutivo residente', 'Cava con etiquetas seleccionadas', 'Vista a los jardines', 'Menú degustación de temporada'],
  },
  {
    id: 'exp-festivales-familiares',
    title: 'Festivales Familiares & Fogatas',
    category: 'festivales',
    categoryLabel: 'Festivales Familiares',
    icon: '🔥',
    description: 'Tardes de campo con parrillas artesanales, cine al aire libre y fogatas temáticas con malvaviscos bajo las estrellas.',
    image: EVENTS_IMAGE,
    schedule: 'Último domingo de cada mes',
    location: 'Pradera Principal & Zona de Fogatas',
    highlights: ['Parrillas BBQ en vivo', 'Cine bajo las estrellas', 'Música criolla & folklore', 'Ambiente 100% integrador'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Atardecer Dorado en el Valle',
    category: 'naturaleza',
    categoryLabel: 'Naturaleza',
    image: HERO_IMAGE,
    caption: 'Vistas panorámicas del horizonte andino desde los miradores privados del club.',
    location: 'Mirador del Bosque',
    colSpan: 'md:col-span-2 lg:col-span-2',
    rowSpan: 'md:row-span-2',
  },
  {
    id: 'gal-2',
    title: 'Oasis Acuático & Solárium',
    category: 'familia',
    categoryLabel: 'Familia',
    image: POOL_IMAGE,
    caption: 'Tardes veraniegas junto a la piscina temperada semiolímpica y cabañas de descansos.',
    location: 'Complejo Acuático',
    colSpan: 'md:col-span-1 lg:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'gal-special',
    title: 'Momentos que Inspiran',
    category: 'naturaleza',
    categoryLabel: 'Exclusivo',
    caption: 'Colección de historias',
    isSpecialCard: true,
    specialIcon: '✨',
    specialTitle: 'Siente la Esencia Quives',
    specialDescription: 'Cada rincón del club está pensado para brindarte paz, desconexión y momentos inolvidables en compañía de quienes más quieres.',
    specialButtonText: 'Explorar fotos en HD',
    colSpan: 'md:col-span-1 lg:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'gal-3',
    title: 'Torneos de Arcilla VIP',
    category: 'deportes',
    categoryLabel: 'Deportes',
    image: TENNIS_IMAGE,
    caption: 'Partidos de alta intensidad en nuestras canchas reglamentarias con estándar profesional.',
    location: 'Complex Deportivo',
    colSpan: 'md:col-span-1 lg:col-span-1',
    rowSpan: 'md:row-span-2',
  },
  {
    id: 'gal-4',
    title: 'Maridaje & Gastronomía Gourmet',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    image: DINING_IMAGE,
    caption: 'Propuestas culinarias internacionales y selección de vinos de autor.',
    location: 'Restaurante Las Palmas',
    colSpan: 'md:col-span-1 lg:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'gal-5',
    title: 'Noches de Gala & Luces',
    category: 'eventos',
    categoryLabel: 'Eventos',
    image: EVENTS_IMAGE,
    caption: 'Música en vivo, coctelería y veladas inolvidables bajo las estrellas.',
    location: 'Salón Real & Terrazas',
    colSpan: 'md:col-span-2 lg:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'gal-6',
    title: 'Refugio Cabañas Bosque',
    category: 'naturaleza',
    categoryLabel: 'Naturaleza',
    image: BUNGALOW_IMAGE,
    caption: 'Bungalows privados inmersos en la vegetación y aire puro del campo.',
    location: 'Zona Cabañas',
    colSpan: 'md:col-span-1 lg:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'gal-7',
    title: 'Picnic & Risas en Familia',
    category: 'familia',
    categoryLabel: 'Familia',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1200&q=80',
    caption: 'Espacios abiertos para que los niños corran libres en un ambiente seguro y natural.',
    location: 'Pradera Central',
    colSpan: 'md:col-span-1 lg:col-span-1',
    rowSpan: 'md:row-span-1',
  },
];

