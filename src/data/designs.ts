export type DesignCategory = 'Todos' | 'Identidad' | 'Paisaje' | 'Cultura';

export type SampleArtworkKey =
  | 'horizonte-pampeano'
  | 'ritual-mate'
  | 'avenida-porteña'
  | 'cerro-sur'
  | 'solsticio-dorado';

export type ImageBgStyle = 'transparent' | 'white-studio' | 'dark-studio';

export interface CaseDesign {
  id: string;
  name: string;
  collection: Exclude<DesignCategory, 'Todos'>;
  finish: string;
  description: string;
  imageSrc?: string;
  bgStyle?: ImageBgStyle;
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
    bgStyle: 'transparent',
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
    bgStyle: 'white-studio',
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
    bgStyle: 'white-studio',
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
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'mapa-fileteado-blanco',
    name: 'Mapa Fileteado Blanco',
    collection: 'Cultura',
    finish: 'Blanco mate con trazo dorado',
    description:
      'Silueta argentina con el Sol de Mayo, tres estrellas en lo alto y marco ornamental de fileteado en dorado.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_2a0nvk2a0nvk2a0n_ce28b9f7.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'mapa-fileteado-negro',
    name: 'Mapa Fileteado Negro',
    collection: 'Cultura',
    finish: 'Negro mate con trazo dorado',
    description:
      'Edición nocturna con mapa argentino, Sol de Mayo central, tres estrellas y fileteado porteño dorado.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_5wa9v95wa9v95wa9_62029b70.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'mate-y-franjas',
    name: 'Mate & Franjas',
    collection: 'Cultura',
    finish: 'Negro mate con franjas celestes',
    description:
      'Ilustración lineal de mate y bombilla en dorado sobre base oscura, enmarcada por franjas celestes y blancas.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_xlcvtnxlcvtnxlcv_f08a31f1.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'franja-central-sol',
    name: 'Franja Central & Sol',
    collection: 'Identidad',
    finish: 'Negro mate minimalista',
    description:
      'Diseño limpio y sobrio con banda vertical celeste y blanca y el Sol de Mayo dorado en la base.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_jjbh2ojjbh2ojjbh_6a52c992.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
];

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'Todos',
  'Identidad',
  'Paisaje',
  'Cultura',
];
