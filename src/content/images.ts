/** All photography in one place.
 *  To use your own photo: put it in /public/photos/ and set `src: '/photos/name.jpg'`.
 *  `fallback` is shown underneath while loading, or if the photo cannot be loaded. */
export type Photo = {
  src: string;
  fallback: string;
  position?: string;
  alt: { ru: string; en: string };
  credit?: string;
};

const un = (id: string) => `https://images.unsplash.com/${id}`;

export const photos = {
  portrait: {
    src: un('photo-1606254094195-33682e329ae1'),
    fallback: '/art/light-1.jpg',
    position: '50% 30%',
    alt: { ru: 'Портрет: женщина в коричневом пальто сидит на стуле', en: 'Portrait of a woman in a brown coat, seated' },
    credit: 'Kinga Howard',
  },
  chair: {
    src: un('photo-1766560284845-543e40a003b8'),
    fallback: '/art/light-2.jpg',
    alt: { ru: 'Кресло в полосах солнечного света', en: 'A chair in stripes of sunlight' },
    credit: 'H&CO',
  },
  plant: {
    src: un('photo-1760783320682-760eb46774f3'),
    fallback: '/art/light-3.jpg',
    alt: { ru: 'Растение и лампа в тёплом свете', en: 'A plant and a lamp in warm light' },
    credit: 'Philipp Hubert',
  },
  notebook: {
    src: un('photo-1598620617137-2ab990aadd37'),
    fallback: '/art/light-4.jpg',
    alt: { ru: 'Раскрытый чистый блокнот', en: 'An open blank notebook' },
    credit: 'Kelly Sikkema',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
