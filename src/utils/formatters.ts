import { ComparisonMode } from '../types/product';

export function onlyDigits(value: string): string {
  return String(value || '').replace(/\D/g, '');
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatCurrencyFromDigits(raw: string): string {
  const digits = onlyDigits(raw);
  const value = digits ? Number(digits) / 100 : 0;
  return formatCurrency(value);
}

export function formatAmountPreview(rawAmount: string, mode: ComparisonMode): string {
  const digits = onlyDigits(rawAmount);
  const value = digits ? Number(digits) / 1000 : 0;
  const label = mode === 'litro' ? 'Litro' : 'Kilo';

  return `${value.toLocaleString('pt-BR', {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  })} ${label}`;
}

export function formatPercent(value: number): string {
  return `${value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}
