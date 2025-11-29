import { StoreItem } from '../types';

export const storeItemsData: StoreItem[] = [
  {
    id: 'item001',
    name: 'Time Token',
    description: 'A token to trade for extra time or special items.',
    price: { amount: 100, currency: 'gold' },
    category: 'currency',
  },
  {
    id: 'item002',
    name: 'Avatar Cosmetic Pack',
    description: 'A set of cool clothes for your avatar.',
    price: { amount: 5, currency: 'timeTokens' },
    category: 'cosmetic',
  },
  {
    id: 'item003',
    name: 'XP Boost (2x)',
    description: 'Double your XP gains for 24 hours.',
    price: { amount: 250, currency: 'gold' },
    category: 'boost',
  },
];
