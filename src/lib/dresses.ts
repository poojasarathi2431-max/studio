import { PlaceHolderImages } from './placeholder-images';

export type DressImage = {
  id: string;
  url: string;
  alt: string;
  hint: string;
};

export type Dress = {
  id: string;
  name: string;
  price: string;
  description: string;
  details: {
    material: string;
    design: string;
    care: string;
  };
  images: DressImage[];
};

function findImage(id: string): DressImage {
  const imageData = PlaceHolderImages.find(img => img.id === id);
  if (!imageData) {
    // Fallback for safety, though it should always be found
    return {
        id: 'fallback',
        url: 'https://picsum.photos/seed/fallback/800/1200',
        alt: 'Fallback image',
        hint: 'dress'
    };
  }
  return {
    id: imageData.id,
    url: imageData.imageUrl,
    alt: imageData.description,
    hint: imageData.imageHint,
  };
}


export const mainDress: Dress = {
  id: 'd001',
  name: 'Ethereal Blossom Gown',
  price: '$1,250',
  description: 'An elegant and modern evening dress crafted from flowing chiffon and silk. The pastel palette of soft pink, cream, and gold complements its flattering silhouette.',
  details: {
    material: 'Flowing Chiffon, Pure Silk, and French Lace.',
    design: 'Features intricate gold-thread embroidery, delicate lace details on the bodice and hem, and a subtle A-line cut.',
    care: 'Dry clean only. Store in a cool, dry place away from direct sunlight.',
  },
  images: [findImage('main-dress')],
};

export const relatedDresses: Dress[] = [
  {
    id: 'd002',
    name: 'Ivory Dream Serenade',
    price: '$980',
    description: 'A classic cream-colored dress perfect for any formal occasion.',
    details: { material: 'Satin', design: 'Mermaid silhouette', care: 'Dry clean' },
    images: [findImage('related-1')],
  },
  {
    id: 'd003',
    name: 'Golden Hour Memento',
    price: '$1,500',
    description: 'Shine bright in this stunning golden silk gown.',
    details: { material: 'Silk Charmeuse', design: 'Cowl neck', care: 'Dry clean' },
    images: [findImage('related-2')],
  },
  {
    id: 'd004',
    name: 'Cerulean Sky',
    price: '$1,100',
    description: 'A breathtaking formal dress in a light blue hue.',
    details: { material: 'Tulle', design: 'Off-shoulder', care: 'Dry clean' },
    images: [findImage('related-3')],
  },
  {
    id: 'd005',
    name: 'Pastel Reverie',
    price: '$1,320',
    description: 'A multi-toned pastel gown that flows with every step.',
    details: { material: 'Organza', design: 'Tiered layers', care: 'Dry clean' },
    images: [findImage('related-4')],
  },
];
