export type Category = 
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'shopping'
  | 'bills'
  | 'health'
  | 'other';

export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: Category;
  date: Date;
}

export const CATEGORIES: { value: Category; label: string; color: string }[] = [
  { value: 'food', label: 'Food & Dining', color: 'hsl(var(--chart-4))' },
  { value: 'transport', label: 'Transport', color: 'hsl(var(--chart-2))' },
  { value: 'entertainment', label: 'Entertainment', color: 'hsl(var(--chart-3))' },
  { value: 'shopping', label: 'Shopping', color: 'hsl(var(--chart-6))' },
  { value: 'bills', label: 'Bills & Utilities', color: 'hsl(var(--chart-5))' },
  { value: 'health', label: 'Health', color: 'hsl(var(--chart-1))' },
  { value: 'other', label: 'Other', color: 'hsl(var(--muted-foreground))' },
];

export const getCategoryInfo = (category: Category) => {
  return CATEGORIES.find(c => c.value === category) || CATEGORIES[6];
};
