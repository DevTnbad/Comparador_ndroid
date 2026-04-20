import React, { useEffect, useRef } from 'react';
import { NativeSyntheticEvent, StyleSheet, Text, TextInput, TextInputSubmitEditingEventData, View } from 'react-native';
import { ProductInput, ComparisonMode } from '../types/product';
import { InputField } from './InputField';
import { ActionButton } from './ActionButton';
import { COLORS } from '../constants/colors';
import { formatAmountPreview, formatCurrencyFromDigits } from '../utils/formatters';

interface Props {
  item: ProductInput;
  index: number;
  mode: ComparisonMode;
  onChangeField: (id: string, field: keyof ProductInput, value: string) => void;
  onRemove: (id: string) => void;
  onSetImage: (id: string, uri?: string) => void;
  onApplyParsed: (
    id: string,
    payload: { rawAmount?: string; rawPrice?: string; mode?: ComparisonMode }
  ) => void;
}

export function ProductCard({
  item,
  index,
  mode,
  onChangeField,
  onRemove,
}: Props) {
  const amountInputRef = useRef<TextInput | null>(null);
  const priceInputRef = useRef<TextInput | null>(null);
  const lastFocusTickRef = useRef<number>(item.autoFocusPriceTick || 0);

  useEffect(() => {
    const currentTick = item.autoFocusPriceTick || 0;

    if (currentTick > lastFocusTickRef.current) {
      priceInputRef.current?.focus();
    }

    lastFocusTickRef.current = currentTick;
  }, [item.autoFocusPriceTick]);

  function handleNameSubmit(event: NativeSyntheticEvent<TextInputSubmitEditingEventData>) {
    const submitted = event.nativeEvent.text || '';
    const hasEmbeddedAmount = /(\d+(?:[.,]\d+)?)\s*(kg|kilo|kilograma|g|gr|grama|gramas|l|lt|litro|litros|ml)\s*$/i.test(submitted.trim());

    if (hasEmbeddedAmount) {
      priceInputRef.current?.focus();
      return;
    }

    amountInputRef.current?.focus();
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Item {index + 1}</Text>
        <ActionButton title="Remover" variant="danger" compact onPress={() => onRemove(item.id)} />
      </View>

      <InputField
        label="Produto"
        value={item.name}
        onChangeText={(value) => onChangeField(item.id, 'name', value)}
        onSubmitEditing={handleNameSubmit}
        returnKeyType="next"
        placeholder="Ex.: Água mineral 500ml"
      />

      <InputField
        ref={amountInputRef}
        label="Peso/Volume"
        value={item.rawAmount}
        onChangeText={(value) => onChangeField(item.id, 'rawAmount', value)}
        onSubmitEditing={() => priceInputRef.current?.focus()}
        returnKeyType="next"
        placeholder="Ex.: 500"
        keyboardType="numeric"
        hint={formatAmountPreview(item.rawAmount, mode)}
      />

      <InputField
        ref={priceInputRef}
        label="Preço"
        value={item.rawPrice}
        onChangeText={(value) => onChangeField(item.id, 'rawPrice', value)}
        returnKeyType="done"
        placeholder="Ex.: 200"
        keyboardType="numeric"
        hint={formatCurrencyFromDigits(item.rawPrice)}
      />

      <InputField
        label="Estabelecimento (opcional)"
        value={item.store || ''}
        onChangeText={(value) => onChangeField(item.id, 'store', value)}
        placeholder="Ex.: Mercado do bairro"
      />

      <Text style={styles.note}>
        Digite apenas números. Preço: 550 = R$ 5,50. Quantidade: 1500 = 1,500 {mode === 'litro' ? 'L' : 'Kg'}.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 18,
    padding: 12,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  note: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
});
