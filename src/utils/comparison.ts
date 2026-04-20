import { ProductCalculated, ProductInput } from '../types/product';
import { formatAmountPreview, formatCurrencyFromDigits } from './formatters';
import { toBaseAmount } from './unitConverter';

export function calculateUnitCost(price: number, amountBase: number): number {
  return price / amountBase;
}

export function areEquivalentCosts(a: number, b: number, tolerance = 0.0001): boolean {
  return Math.abs(a - b) <= tolerance;
}

export function calculateSavings(bestCost: number, otherCost: number): number {
  return ((otherCost - bestCost) / otherCost) * 100;
}

export function processItems(items: ProductInput[]): ProductCalculated[] {
  const processed = items.map<ProductCalculated>((item) => {
    const amountBase = toBaseAmount(item.rawAmount);
    const priceValue = Number(item.rawPrice) / 100;
    const unitCost = calculateUnitCost(priceValue, amountBase);

    return {
      ...item,
      amountBase,
      priceValue,
      unitCost,
      unitLabel: item.mode === 'litro' ? 'Litro' : 'Kilo',
      unitShort: item.mode === 'litro' ? 'L' : 'Kg',
      displayAmount: formatAmountPreview(item.rawAmount, item.mode),
      displayPrice: formatCurrencyFromDigits(item.rawPrice),
      rank: 0,
      isTie: false,
      tieLabel: null,
      savingsVsSecond: null,
      savingsVsMostExpensive: null,
    };
  });

  processed.sort((a, b) => a.unitCost - b.unitCost);
  applyRankingWithTies(processed);
  applySavings(processed);

  return processed;
}

export function applyRankingWithTies(items: ProductCalculated[]): void {
  let currentRank = 1;

  for (let index = 0; index < items.length; index += 1) {
    if (index === 0) {
      items[index].rank = 1;
      continue;
    }

    if (areEquivalentCosts(items[index].unitCost, items[index - 1].unitCost)) {
      items[index].rank = items[index - 1].rank;
      items[index].isTie = true;
      items[index - 1].isTie = true;
    } else {
      currentRank = index + 1;
      items[index].rank = currentRank;
    }
  }

  for (const item of items) {
    item.tieLabel = item.isTie ? `${item.rank}º lugar (empatado)` : null;
  }
}

export function applySavings(items: ProductCalculated[]): void {
  if (items.length < 2) {
    return;
  }

  const best = items[0];
  const mostExpensive = items[items.length - 1];

  if (!best.isTie || (best.isTie && items.every((item) => areEquivalentCosts(item.unitCost, best.unitCost)) === false)) {
    if (!areEquivalentCosts(best.unitCost, mostExpensive.unitCost)) {
      best.savingsVsMostExpensive = calculateSavings(best.unitCost, mostExpensive.unitCost);
    }
  }

  const secondDifferent = items.find(
    (item, index) => index > 0 && !areEquivalentCosts(item.unitCost, best.unitCost)
  );

  if (secondDifferent) {
    best.savingsVsSecond = calculateSavings(best.unitCost, secondDifferent.unitCost);
  }
}

export function getHeatPalette(index: number, total: number) {
  const ratio = total <= 1 ? 0 : index / (total - 1);

  if (ratio === 0) {
    return {
      backgroundColor: '#effaf1',
      borderColor: '#8fcb9e',
      pillColor: '#d5f0dc',
    };
  }

  if (ratio < 0.34) {
    return {
      backgroundColor: '#f7f9e8',
      borderColor: '#d8dc8f',
      pillColor: '#f0f3cb',
    };
  }

  if (ratio < 0.67) {
    return {
      backgroundColor: '#fff7e7',
      borderColor: '#f0ca7b',
      pillColor: '#fde7b6',
    };
  }

  return {
    backgroundColor: '#fff0f0',
    borderColor: '#e3aaaa',
    pillColor: '#f7d0d0',
  };
}
