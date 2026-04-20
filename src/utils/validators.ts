import { ProductInput } from '../types/product';

export function hasAtLeastTwoValidItems(items: ProductInput[]): boolean {
  return items.filter((item) => item.name && item.rawAmount && item.rawPrice).length >= 2;
}
