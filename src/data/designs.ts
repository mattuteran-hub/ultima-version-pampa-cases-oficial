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
    name: 'Sol Dorado',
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
    name: 'Mapa Blanco',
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
    name: 'Mapa Negro',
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
    name: 'Mate Argentino',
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
    name: 'Bandera Argentina II',
    collection: 'Identidad',
    finish: 'Negro mate minimalista',
    description:
      'Diseño limpio y sobrio con banda vertical celeste y blanca y el Sol de Mayo dorado en la base.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_jjbh2ojjbh2ojjbh_6a52c992.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'medialunas-celeste',
    name: 'Medialunas Celeste',
    collection: 'Cultura',
    finish: 'Celeste mate con trazo blanco',
    description:
      'Ilustración lineal de medialunas argentinas en blanco sobre base celeste mate suave al tacto.',
    imageSrc: '/assets/aistudio/Funda_Celeste_con_Croissants_Blancos_99e6f5ff.png',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'medialunas-dorado',
    name: 'Medialunas Dorado',
    collection: 'Cultura',
    finish: 'Negro mate con trazo dorado',
    description:
      'Estampa continua de medialunas en línea fina dorada sobre fondo negro mate aterciopelado.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_za25h2za25h2za25_a6b5ff3b.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'yaguarete-dorado',
    name: 'Yaguareté Dorado',
    collection: 'Paisaje',
    finish: 'Dorado suave con trazo blanco',
    description:
      'Ilustración orgánica de fauna autóctona en blanco cálido sobre acabado dorado mate satinado.',
    imageSrc: '/assets/aistudio/Funda_Dorada_con_Gran_Felino_Blanco_e3258fdd.png',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'yaguarete-negro',
    name: 'Yaguareté Negro',
    collection: 'Paisaje',
    finish: 'Negro mate con trazo dorado',
    description:
      'Silueta felina inspirada en la fauna del norte argentino, estampada en dorado sobre negro mate.',
    imageSrc: '/assets/aistudio/Funda_negra_con_leopardo_dorado_28a9eb4c.png',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'obelisco-blanco',
    name: 'Obelisco Blanco',
    collection: 'Cultura',
    finish: 'Blanco cálido con celeste y oro',
    description:
      'Ilustración del Obelisco porteño con franjas celestes en diagonal y el Sol de Mayo en relieve dorado.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_4qx6so4qx6so4qx6_769ce2d1.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'obelisco-nocturno',
    name: 'Obelisco Nocturno',
    collection: 'Cultura',
    finish: 'Negro mate con celeste y oro',
    description:
      'Edición nocturna del Obelisco porteño con trazos celestes en diagonal y el Sol de Mayo dorado.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_koy7f0koy7f0koy7_f3d5f6fe.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'laureles-celeste',
    name: 'Laureles Celeste',
    collection: 'Cultura',
    finish: 'Celeste mate con trazo blanco',
    description:
      'Pelota clásica rodeada de laureles en línea fina blanca sobre base celeste mate suave al tacto.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_ccqwqvccqwqvccqw_19f31d26.jpg',
    bgStyle: 'white-studio',
    isSample: false,
  },
  {
    id: 'laureles-negro',
    name: 'Laureles Negro',
    collection: 'Cultura',
    finish: 'Negro mate con trazo cálido',
    description:
      'Pelota clásica con laureles en blanco cálido sobre fondo negro mate aterciopelado.',
    imageSrc: '/assets/aistudio/Gemini_Generated_Image_shbnxbshbnxbshbn_eeeb91b8.jpg',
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
