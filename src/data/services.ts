import type { LucideIcon } from 'lucide-react';
import { Droplets, Gauge, Drill, Network, Waves } from 'lucide-react';

export type GalleryItem = { src?: string; caption: string; ratio?: number };

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  /**
   * Foto de fondo del hero (a pantalla completa). `position` es el object-position que mantiene
   * el equipo a la vista al recortarse en móvil (p. ej. '65% center'). Si falta, se muestra un fondo de marca.
   */
  heroImage?: { src: string; position?: string };
  /**
   * Fotos de trabajos realizados. El caption se usa como texto alternativo (no se muestra).
   * `ratio` (ancho/alto, por defecto 16/9) permite mostrar la foto completa sin recortarla.
   * La galería se adapta a la cantidad de fotos con src; sin fotos muestra espacios de marca.
   */
  gallery: GalleryItem[];
  summary: string;
  description: string[];
  benefits: { title: string; description: string }[];
  steps: string[];
};

export const services: Service[] = [
  {
    slug: 'tratamiento-agua-potable',
    title: 'Tratamiento de agua potable',
    shortTitle: 'Tratamiento de agua',
    icon: Droplets,
    heroImage: { src: '/images/servicios/tratamiento-tecnico-dosificadores.jpg', position: '74% center' },
    gallery: [
      { src: '/images/servicios/tratamiento-instalacion-dosificadora.jpg', caption: 'Técnico instalando bombas dosificadoras de cloro y regulador de pH', ratio: 16 / 9 },
      { src: '/images/servicios/tratamiento-bombas-dosificadoras.jpg', caption: 'Bombas dosificadoras en sala de tratamiento de agua', ratio: 16 / 9 },
    ],
    summary: 'Diagnóstico y tratamiento de tu fuente de agua: eliminamos sedimentos, hierro, manganeso, turbiedad y corregimos pH y dureza para un agua segura y de excelente sabor.',
    description: [
      'Si tu agua presenta color, mal olor, manchas en artefactos o sabor metálico, existe una solución. Analizamos los parámetros críticos de tu fuente y diseñamos el tratamiento que corrige el problema de raíz: filtración, desinfección, ablandamiento, corrección de pH u ósmosis inversa.',
      'Atendemos hogares, empresas, parcelas y sistemas de agua potable rural (APR) del sur de Chile, con equipos certificados y acompañamiento desde el diagnóstico hasta la puesta en marcha y el seguimiento.',
    ],
    benefits: [
      { title: 'Diagnóstico preciso', description: 'Análisis de laboratorio para identificar qué parámetros están fuera de norma.' },
      { title: 'Agua segura y sin manchas', description: 'Eliminamos bacterias, sedimentos, hierro y manganeso que tiñen loza y ropa.' },
      { title: 'Mejor sabor y pH equilibrado', description: 'Sin olor a cloro ni sabor metálico, y con cañerías y calefont protegidos.' },
      { title: 'Cumplimiento normativo', description: 'Soluciones orientadas a los requisitos de la NCh 409 de agua potable.' },
    ],
    steps: ['Visita técnica y toma de muestras', 'Informe de resultados y propuesta', 'Instalación y puesta en marcha', 'Verificación y mantención'],
  },
  {
    slug: 'instalacion-filtros-presion',
    title: 'Instalación de Filtros en Presión',
    shortTitle: 'Filtros en presión',
    icon: Gauge,
    heroImage: { src: '/images/servicios/filtro-presion-instalacion-rural.jpg', position: '68% center' },
    gallery: [
      { src: '/images/servicios/filtro-presion-mantencion.jpg', caption: 'Revisión técnica y mantención del filtro en presión', ratio: 16 / 9 },
      { src: '/images/servicios/filtro-presion-equipo.jpg', caption: 'Filtro en presión con válvulas, manómetros y visor de carga', ratio: 1 },
    ],
    summary: 'Suministro e instalación de filtros presurizados para agua filtrada en toda tu casa, más el cambio de cargas filtrantes cuando tu equipo pierde rendimiento.',
    description: [
      'Los filtros en presión se instalan en la entrada de la red y tratan toda el agua de la vivienda o empresa. Son ideales para agua de pozo, APR o red con exceso de sedimentos. Suministramos el equipo completo (estanque, válvula y medio filtrante), lo instalamos y configuramos el retrolavado.',
      'Con el uso, los medios filtrantes se saturan. También realizamos el cambio de cargas: retiro del medio saturado, limpieza del estanque y recarga con arena sílice, carbón activado, zeolita o resinas certificadas, dejando el equipo operativo el mismo día.',
    ],
    benefits: [
      { title: 'Agua filtrada en toda la casa', description: 'Cocina, baños y lavandería reciben agua limpia.' },
      { title: 'Cambio de cargas en el día', description: 'Retiro, recarga y puesta en marcha en una sola visita.' },
      { title: 'Medios certificados', description: 'Arena sílice, carbón activado, zeolita y resinas aptas para agua potable.' },
      { title: 'Garantía y respaldo', description: 'Equipos con garantía y servicio técnico local en Puerto Montt.' },
    ],
    steps: ['Evaluación de consumo, presión y equipo', 'Suministro o recarga del medio filtrante', 'Instalación y retrolavado', 'Prueba de funcionamiento y capacitación'],
  },
  {
    slug: 'mantencion-pozos-profundos',
    title: 'Mantención pozos profundos',
    shortTitle: 'Pozos profundos',
    icon: Drill,
    heroImage: { src: '/images/servicios/pozo-mantencion-tecnico.jpg', position: '78% center' },
    gallery: [
      { src: '/images/servicios/pozo-revision-valvulas.jpg', caption: 'Revisión de válvulas y manómetro en la salida de un pozo profundo', ratio: 16 / 9 },
      { src: '/images/servicios/pozo-prueba-caudal.jpg', caption: 'Prueba de caudal y limpieza de pozo profundo', ratio: 16 / 9 },
      { src: '/images/servicios/pozo-caseta-impulsion.jpg', caption: 'Mantención de línea de impulsión y caseta de control del pozo', ratio: 16 / 9 },
    ],
    summary: 'Mantención preventiva y correctiva de pozos profundos, bombas sumergibles y sistemas de impulsión.',
    description: [
      'Un pozo sin mantención pierde caudal y puede contaminarse. Realizamos limpieza, desinfección, revisión de bombas sumergibles, tableros eléctricos y sistemas de presurización.',
      'Atendemos pozos de uso domiciliario, agrícola e industrial en Puerto Montt y alrededores, con planes de mantención periódica.',
    ],
    benefits: [
      { title: 'Caudal asegurado', description: 'Limpieza y revisión para mantener la producción del pozo.' },
      { title: 'Agua desinfectada', description: 'Cloración y control sanitario del pozo y estanques.' },
      { title: 'Menos fallas', description: 'Detectamos desgaste en bombas y tableros antes de que fallen.' },
      { title: 'Planes periódicos', description: 'Programas de mantención anual o semestral a tu medida.' },
    ],
    steps: ['Inspección del pozo y equipos', 'Limpieza y desinfección', 'Revisión de bomba y tablero', 'Informe técnico'],
  },
  {
    slug: 'instalacion-red-agua',
    title: 'Instalación red de agua potable',
    shortTitle: 'Red de agua potable',
    icon: Network,
    heroImage: { src: '/images/servicios/red-agua-estanques-lago.jpg', position: '62% center' },
    gallery: [
      { src: '/images/servicios/red-agua-sala-bombas.jpg', caption: 'Estanques de acumulación, filtro, bombas y estanque hidroneumático bajo cobertizo', ratio: 1671 / 941 },
    ],
    summary: 'Diseño e instalación de redes de agua potable para viviendas, parcelas y proyectos, desde la fuente hasta la llave.',
    description: [
      'Ejecutamos redes de agua potable completas: matrices, arranques, estanques de acumulación, sistemas de presurización y conexiones domiciliarias.',
      'Trabajamos con materiales certificados (PVC, HDPE, PPR) y entregamos una instalación ordenada, probada a presión y lista para operar.',
    ],
    benefits: [
      { title: 'Proyecto integral', description: 'Desde la fuente hasta cada punto de consumo.' },
      { title: 'Materiales certificados', description: 'Tuberías y fittings aptos para agua potable.' },
      { title: 'Pruebas de presión', description: 'Verificamos hermeticidad antes de la entrega.' },
      { title: 'Ideal para parcelas', description: 'Experiencia en loteos y sectores rurales del sur.' },
    ],
    steps: ['Levantamiento en terreno', 'Diseño y presupuesto', 'Ejecución de obra', 'Pruebas y entrega'],
  },
  {
    slug: 'instalacion-sistemas-presurizados',
    title: 'Instalación de sistemas presurizados',
    shortTitle: 'Sistemas presurizados',
    icon: Waves,
    heroImage: { src: '/images/servicios/sistema-presurizado-sala-bombas.jpg', position: '55% center' },
    gallery: [
      { src: '/images/servicios/sistema-presurizado-mantencion.jpg', caption: 'Mantención de sistema presurizado con bombas verticales', ratio: 16 / 9 },
      { src: '/images/servicios/sistema-presurizado-equipo.jpg', caption: 'Equipo presurizador con tablero de control y estanque hidroneumático', ratio: 1 },
    ],
    summary: 'Instalación de bombas presurizadoras y estanques hidroneumáticos para tener presión constante en todas las llaves, duchas y artefactos.',
    description: [
      '¿Poca presión en la ducha o el segundo piso? Instalamos sistemas presurizados con bomba, estanque hidroneumático y control automático (presostato o variador de frecuencia) que mantienen una presión estable aunque se usen varias llaves a la vez.',
      'Dimensionamos el equipo según tu consumo, altura y número de baños, y lo integramos con tu pozo, estanque de acumulación o red existente. Ideal para viviendas, parcelas, edificios pequeños y empresas.',
    ],
    benefits: [
      { title: 'Presión constante', description: 'Ducha, cocina y segundo piso con el mismo caudal, sin variaciones.' },
      { title: 'Equipo bien dimensionado', description: 'Bomba y estanque calculados según tu consumo real.' },
      { title: 'Funcionamiento automático', description: 'Partida y parada automática, con protección contra marcha en seco.' },
      { title: 'Menor consumo eléctrico', description: 'Opciones con variador de frecuencia para ahorrar energía.' },
    ],
    steps: ['Evaluación de presión y consumo', 'Selección de bomba y estanque', 'Instalación y conexión eléctrica', 'Calibración y prueba de funcionamiento'],
  },
];

/** Foto para tarjetas (home): la del hero o, si no hay, la primera de la galería. */
export function getServiceCardImage(service: Service): string | undefined {
  return service.heroImage?.src ?? service.gallery.find((item) => item.src)?.src;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
