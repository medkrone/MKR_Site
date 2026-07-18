export type ProductLine = {
  id: string;
  name: string;
  image: string; // URL to placeholder or real image
  shortDesc: string;
  link: string;
};

export const products = {
  optalis: {
    cameras: [
      {
        id: 'opt‑cam‑basic',
        name: 'Optalis Basic Camera',
        image: 'https://via.placeholder.com/400x300?text=Camera',
        shortDesc: 'Full‑HD камера среднего ценового сегмента.',
        link: '/optalis/cameras/opt‑cam‑basic',
      },
      // Add more camera lines here
    ] as ProductLine[],
    lighting: [
      {
        id: 'opt‑light‑standard',
        name: 'Optalis Standard Lighting',
        image: 'https://via.placeholder.com/400x300?text=Lighting',
        shortDesc: 'Надёжный световой модуль для эндоскопов.',
        link: '/optalis/lighting/opt‑light‑standard',
      },
      // Add more lighting lines here
    ] as ProductLine[],
  },
  orvion: {
    cameras: [
      {
        id: 'orv‑cam‑pro',
        name: 'Orvion Pro Camera',
        image: 'https://via.placeholder.com/400x300?text=Camera',
        shortDesc: '4K камера с поддержкой флюоресцентной навигации.',
        link: '/orvion/cameras/orv‑cam‑pro',
      },
      // Add more camera lines here
    ] as ProductLine[],
    lighting: [
      {
        id: 'orv‑light‑pro',
        name: 'Orvion Pro Lighting',
        image: 'https://via.placeholder.com/400x300?text=Lighting',
        shortDesc: 'Экспертный световой модуль ICG.',
        link: '/orvion/lighting/orv‑light‑pro',
      },
      // Add more lighting lines here
    ] as ProductLine[],
  },
};
