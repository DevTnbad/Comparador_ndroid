import { useMemo, useState } from 'react';
import { ProductInput, ComparisonMode } from '../types/product';
import { onlyDigits } from '../utils/formatters';

function createEmptyProduct(mode: ComparisonMode): ProductInput {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    name: '',
    mode,
    rawAmount: '',
    rawPrice: '',
    store: '',
    imageUri: undefined,
    autoFocusPriceTick: 0,
  };
}

function extractAmountFromName(value: string): {
  cleanName: string;
  rawAmount?: string;
  detectedMode?: ComparisonMode;
} {
  const text = String(value || '').trim();

  const match = text.match(/^(.*?)(?:\s+|^)(\d+(?:[.,]\d+)?)\s*(kg|kilo|kilograma|g|gr|grama|gramas|l|lt|litro|litros|ml)\s*$/i);

  if (!match) {
    return { cleanName: value };
  }

  const [, baseName, amountText, unitText] = match;
  const normalizedAmount = Number(String(amountText).replace(',', '.'));

  if (Number.isNaN(normalizedAmount) || normalizedAmount <= 0) {
    return { cleanName: value };
  }

  const unit = unitText.toLowerCase();

  if (['kg', 'kilo', 'kilograma'].includes(unit)) {
    return {
      cleanName: baseName.trim(),
      rawAmount: String(Math.round(normalizedAmount * 1000)),
      detectedMode: 'kilo',
    };
  }

  if (['g', 'gr', 'grama', 'gramas'].includes(unit)) {
    return {
      cleanName: baseName.trim(),
      rawAmount: String(Math.round(normalizedAmount)),
      detectedMode: 'kilo',
    };
  }

  if (['l', 'lt', 'litro', 'litros'].includes(unit)) {
    return {
      cleanName: baseName.trim(),
      rawAmount: String(Math.round(normalizedAmount * 1000)),
      detectedMode: 'litro',
    };
  }

  if (unit === 'ml') {
    return {
      cleanName: baseName.trim(),
      rawAmount: String(Math.round(normalizedAmount)),
      detectedMode: 'litro',
    };
  }

  return { cleanName: value };
}

export function useComparisonForm() {
  const [mode, setMode] = useState<ComparisonMode>('kilo');
  const [items, setItems] = useState<ProductInput[]>([
    createEmptyProduct('kilo'),
    createEmptyProduct('kilo'),
  ]);

  const validItems = useMemo(
    () => items.filter((item) => item.name && item.rawAmount && item.rawPrice),
    [items]
  );

  function updateMode(nextMode: ComparisonMode) {
    setMode(nextMode);
    setItems((current) =>
      current.map((item) => ({
        ...item,
        mode: nextMode,
      }))
    );
  }

  function addItem() {
    setItems((current) => {
      const firstItem = current[0];
      return [
        ...current,
        {
          ...createEmptyProduct(mode),
          name: firstItem?.name || '',
          store: firstItem?.store || '',
        },
      ];
    });
  }

  function removeItem(id: string) {
    setItems((current) => {
      if (current.length <= 2) {
        return current;
      }
      return current.filter((item) => item.id !== id);
    });
  }

  function updateItem(id: string, field: keyof ProductInput, value: string) {
    setItems((current) => {
      const firstItem = current[0];
      const targetItem = current.find((item) => item.id === id);

      if (!targetItem) return current;

      const previousFirstName = firstItem?.name || '';
      const previousFirstStore = firstItem?.store || '';

      return current.map((item, index) => {
        if (item.id === id) {
          if (field === 'rawAmount' || field === 'rawPrice') {
            return { ...item, [field]: onlyDigits(value) };
          }

          if (field === 'name') {
            const parsed = extractAmountFromName(value);
            const nextItem: ProductInput = {
              ...item,
              name: parsed.cleanName,
              rawAmount: parsed.rawAmount ?? item.rawAmount,
              mode: parsed.detectedMode ?? item.mode,
              autoFocusPriceTick:
                parsed.rawAmount && parsed.detectedMode
                  ? (item.autoFocusPriceTick || 0) + 1
                  : item.autoFocusPriceTick || 0,
            };
            return nextItem;
          }

          return { ...item, [field]: value };
        }

        if (id === firstItem?.id && index > 0) {
          if (field === 'name') {
            if (!item.name || item.name === previousFirstName) {
              const parsed = extractAmountFromName(value);
              return {
                ...item,
                name: parsed.cleanName,
              };
            }
          }

          if (field === 'store') {
            if (!item.store || item.store === previousFirstStore) {
              return {
                ...item,
                store: value,
              };
            }
          }
        }

        return item;
      });
    });

    if (field === 'name') {
      const parsed = extractAmountFromName(value);
      if (parsed.detectedMode) {
        setMode(parsed.detectedMode);
        setItems((current) =>
          current.map((item) => ({
            ...item,
            mode: parsed.detectedMode || item.mode,
          }))
        );
      }
    }
  }

  function setItemImage(id: string, imageUri?: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, imageUri } : item))
    );
  }

  function applyParsedData(
    id: string,
    payload: { rawAmount?: string; rawPrice?: string; mode?: ComparisonMode }
  ) {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              rawAmount: payload.rawAmount ?? item.rawAmount,
              rawPrice: payload.rawPrice ?? item.rawPrice,
              mode: payload.mode ?? item.mode,
            }
          : item
      )
    );

    if (payload.mode) {
      updateMode(payload.mode);
    }
  }

  function clearAll() {
    setMode('kilo');
    setItems([createEmptyProduct('kilo'), createEmptyProduct('kilo')]);
  }

  return {
    mode,
    items,
    validItems,
    addItem,
    removeItem,
    updateItem,
    updateMode,
    setItemImage,
    applyParsedData,
    clearAll,
  };
}
