export const CATEGORIES = [
  { id: 'food', label: 'Food & Drinks', icon: 'restaurant-outline' },
  { id: 'transport', label: 'Transport', icon: 'car-outline' },
  { id: 'hotel', label: 'Hotel & Stay', icon: 'bed-outline' },
  { id: 'shopping', label: 'Shopping', icon: 'bag-outline' },
  { id: 'entertainment', label: 'Entertainment', icon: 'film-outline' },
  { id: 'health', label: 'Health', icon: 'medkit-outline' },
  { id: 'utilities', label: 'Utilities', icon: 'flash-outline' },
  { id: 'travel', label: 'Travel', icon: 'airplane-outline' },
  { id: 'education', label: 'Education', icon: 'school-outline' },
  { id: 'other', label: 'Other', icon: 'ellipsis-horizontal-circle-outline' },
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];

export function getCategory(id: string) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}
