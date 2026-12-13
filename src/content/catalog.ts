/** Structure of services and products. Texts live in ru.ts / en.ts under the same ids. */
import type { PhotoKey } from './images';

export const serviceIds = ['individual', 'support', 'coaching'] as const;
export type ServiceId = (typeof serviceIds)[number];

export type Product = {
  id: 'inner-support' | 'evening-notes' | 'boundaries';
  category: 'guide' | 'material' | 'program';
  tone: 'champagne' | 'espresso' | 'taupe';
  /** Photo shown around the designed cover. */
  photo: PhotoKey;
  /** Optional ready-made cover image, e.g. '/photos/cover.jpg'. Replaces the designed cover. */
  cover?: string;
  /** Payment link (Stripe, LiqPay, etc.). Empty means demo mode. */
  paymentUrl?: string;
};

export const products: Product[] = [
  { id: 'inner-support', category: 'guide', tone: 'champagne', photo: 'plant' },
  { id: 'evening-notes', category: 'material', tone: 'espresso', photo: 'notebook' },
  { id: 'boundaries', category: 'program', tone: 'taupe', photo: 'chair' },
];
