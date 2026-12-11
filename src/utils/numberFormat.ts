import type { LanguageCode } from '../types/wellness';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'] as const;

export function toPersianDigits(input: string | number): string {
  return String(input)
    .replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d)
    .replace(/[٠-٩]/g, (d) => {
      const idx = ARABIC_DIGITS.indexOf(d as (typeof ARABIC_DIGITS)[number]);
      return idx >= 0 ? (PERSIAN_DIGITS[idx] ?? d) : d;
    });
}

export function toAsciiDigits(input: string): string {
  return String(input)
    .replace(/[۰-۹]/g, (d) => {
      const idx = PERSIAN_DIGITS.indexOf(d as (typeof PERSIAN_DIGITS)[number]);
      return idx >= 0 ? String(idx) : d;
    })
    .replace(/[٠-٩]/g, (d) => {
      const idx = ARABIC_DIGITS.indexOf(d as (typeof ARABIC_DIGITS)[number]);
      return idx >= 0 ? String(idx) : d;
    });
}

export function sanitizeNumericInput(raw: string): string {
  return toAsciiDigits(raw).replace(/[^0-9]/g, '');
}

export function formatNumber(value: string | number, lang: LanguageCode): string {
  const str = String(value);
  return lang === 'fa' ? toPersianDigits(str) : str;
}

export function formatDateKeyDisplay(dateKey: string, lang: LanguageCode): string {
  return lang === 'fa' ? toPersianDigits(dateKey) : dateKey;
}
