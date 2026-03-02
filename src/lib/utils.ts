import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(amount: number) {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export const THEME = {
  primary: '#D32F2F', // Red
  secondary: '#000000', // Black
  accent: '#D4AF37', // Gold
  background: '#FFFFFF',
};
