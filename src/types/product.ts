export type ComparisonMode = 'kilo' | 'litro';

export interface ProductInput {
  id: string;
  name: string;
  mode: ComparisonMode;
  rawAmount: string;
  rawPrice: string;
  store?: string;
  imageUri?: string;
  autoFocusPriceTick?: number;
}

export interface ProductCalculated extends ProductInput {
  amountBase: number;
  priceValue: number;
  unitCost: number;
  unitLabel: string;
  unitShort: string;
  displayAmount: string;
  displayPrice: string;
  isTie?: boolean;
  rank?: number;
  tieLabel?: string | null;
  savingsVsSecond?: number | null;
  savingsVsMostExpensive?: number | null;
}

export interface ParsedProductData {
  normalizedAmountDigits?: string;
  detectedMode?: ComparisonMode;
  normalizedPriceDigits?: string;
  rawText: string;
}
