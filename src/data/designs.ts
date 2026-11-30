export type DesignCategory = 'Todos' | 'Identidad' | 'Paisaje' | 'Cultura';

export type SampleArtworkKey =
  | 'horizonte-pampeano'
  | 'ritual-mate'
  | 'avenida-porteña'
  | 'cerro-sur'
  | 'solsticio-dorado';

export interface CaseDesign {
  id: string;
  name: string;
  collection: Exclude<DesignCategory, 'Todos'>;
  finish: string;
  description: string;
  imageSrc?: string;
  hasOpaqueBg?: boolean;
  artworkKey?: SampleArtworkKey;
  isSample?: boolean;
}

export const CASE_DESIGNS: CaseDesign[] = [
  {
    id: 'sol-de-mayo',
    name: 'Bandera & Sol de Mayo',
    collection: 'Identidad',
    finish: 'Textura cuero granulado',
    description:
      'Franjas celeste y blanco cálido con el Sol de Mayo en relieve dorado. Nuestro diseño insignia.',
    imageSrc: '/assets/aistudio/Funda_de_celular_con_bandera_argentina_e5455104.png',
    hasOpaqueBg: false,
    isSample: false,
  },
  {
    id: 'ondas-del-sol',
    name: 'Ondas del Sol',
    collection: 'Paisaje',
    finish: 'Mate suave al tacto',
    description:
      'Base blanco cálido con ondas celestes, filetes dorados sutiles y el Sol de Mayo en el borde inferior.',
    imageSrc: '/assets/aistudio/Funda_de_celular_con_ondas_y_sol_b99a07ae.png',
    hasOpaqueBg: true,
    isSample: false,
  },
  {
    id: 'sol-nocturno-dorado',
    name: 'Sol Nocturno Dorado',
    collection: 'Identidad',
    finish: 'Negro mate aterciopelado',
    description:
      'Fondo negro mate profundo con trazos curvos finos y el Sol de Mayo protagonista en dorado suave.',
    imageSrc: '/assets/aistudio/Funda_Negra_con_Sol_Dorado_01750233.png',
    hasOpaqueBg: true,
    isSample: false,
  },
  {
    id: 'cielo-austral',
    name: 'Cielo Austral',
    collection: 'Paisaje',
    finish: 'Negro mate con detalles celeste y oro',
    description:
      'Composición nocturna con cintas celestes y doradas, destellos estelares y el Sol de Mayo en trazo fino.',
    imageSrc: '/assets/aistudio/Funda_negra_con_sol_y_estrellas_dado_0eb2639f.png',
    hasOpaqueBg: true,
    isSample: false,
  },
  {
    id: 'ritual-mate',
    name: 'Ritual de Sobremesa',
    collection: 'Cultura',
    finish: 'Acabado satinado · Muestra',
    description:
      'Ilustración minimalista en línea fina que celebra la ronda de mate y los momentos cotidianos.',
    artworkKey: 'ritual-mate',
    isSample: true,
  },
  {
    id: 'avenida-portena',
    name: 'Trazos de Buenos Aires',
    collection: 'Cultura',
    finish: 'Mate arquitectónico · Muestra',
    description:
      'Geometría urbana inspirada en cúpulas, balcones clásicos y la estética porteña contemporánea.',
    artworkKey: 'avenida-porteña',
    isSample: true,
  },
];

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'Todos',
  'Identidad',
  'Paisaje',
  'Cultura',
];
