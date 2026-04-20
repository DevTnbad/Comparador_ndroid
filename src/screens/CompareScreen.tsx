import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useComparisonForm } from '../hooks/useComparisonForm';
import { ActionButton } from '../components/ActionButton';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { ResultCard } from '../components/ResultCard';
import { COLORS } from '../constants/colors';
import { processItems } from '../utils/comparison';
import { saveComparison } from '../database/comparisonRepository';
import { ComparisonRecord } from '../types/comparison';
import { ProductCalculated } from '../types/product';

interface Props {
  onSaved: () => void;
}

export function CompareScreen({ onSaved }: Props) {
  const {
    mode,
    items,
    validItems,
    addItem,
    removeItem,
    updateItem,
    updateMode,
    clearAll,
  } = useComparisonForm();

  const [results, setResults] = useState<ProductCalculated[]>([]);

  const allFilledCount = useMemo(
    () => items.filter((item) => item.name && item.rawAmount && item.rawPrice).length,
    [items]
  );

  function handleCompare() {
    if (validItems.length < 2) {
      Alert.alert('Atenção', 'Preencha pelo menos 2 produtos válidos para comparar.');
      return;
    }

    const processed = processItems(validItems);
    setResults(processed);
  }

  async function handleSave() {
    if (results.length < 2) {
      Alert.alert('Atenção', 'Faça uma comparação antes de salvar no histórico.');
      return;
    }

    const record: ComparisonRecord = {
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
      comparisonType: mode,
      items: results,
    };

    try {
      await saveComparison(record);
      Alert.alert('Salvo', 'A comparação foi salva no histórico do aparelho.');
      onSaved();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a comparação.');
      console.error(error);
    }
  }

  function handleClear() {
    clearAll();
    setResults([]);
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.panel}>
        <Text style={styles.heading}>Comparação rápida</Text>
        <Text style={styles.subheading}>
          Digite apenas números em preço e peso/volume. O nome e o estabelecimento do item 1 são replicados para os demais, mas podem ser alterados.
        </Text>

        <View style={styles.infoStrip}>
          <Text style={styles.infoText}><Text style={styles.infoStrong}>Preço:</Text> 5 = R$ 0,05 | 550 = R$ 5,50</Text>
          <Text style={styles.infoText}><Text style={styles.infoStrong}>Peso/Volume:</Text> 350 = 0,350 {mode === 'litro' ? 'Litro' : 'Kilo'}</Text>
          <Text style={styles.infoText}><Text style={styles.infoStrong}>Dica:</Text> ao digitar algo como “Água mineral 500ml”, o app joga 500 para o campo Peso/Volume e avança para Preço.</Text>
          <Text style={styles.infoText}><Text style={styles.infoStrong}>Produtos válidos:</Text> {allFilledCount}</Text>
        </View>

        <View style={styles.modeRow}>
          <Text style={styles.modeLabel}>Comparar por:</Text>
          <ActionButton
            title="Peso (Kilo)"
            variant={mode === 'kilo' ? 'primary' : 'secondary'}
            compact
            onPress={() => updateMode('kilo')}
          />
          <ActionButton
            title="Volume (Litro)"
            variant={mode === 'litro' ? 'primary' : 'secondary'}
            compact
            onPress={() => updateMode('litro')}
          />
        </View>

        {items.map((item, index) => (
          <ProductCard
            key={item.id}
            item={item}
            index={index}
            mode={mode}
            onChangeField={updateItem}
            onRemove={removeItem}
            onSetImage={() => {}}
            onApplyParsed={() => {}}
          />
        ))}

        <View style={styles.actions}>
          <ActionButton title="+ Adicionar item" variant="secondary" onPress={addItem} />
          <ActionButton title="Comparar" onPress={handleCompare} />
        </View>

        <View style={styles.actions}>
          <ActionButton title="Salvar no histórico" variant="ghost" onPress={handleSave} />
          <ActionButton title="Limpar" variant="danger" onPress={handleClear} />
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.heading}>Resultado</Text>
        <Text style={styles.subheading}>Ranking do mais vantajoso para o mais caro, com tratamento de empate.</Text>

        {results.length === 0 ? (
          <EmptyState
            title="Preencha pelo menos 2 produtos"
            subtitle="Depois toque em Comparar para ver o ranking."
          />
        ) : (
          results.map((item, index) => (
            <ResultCard key={`${item.id}-${index}`} item={item} index={index} total={results.length} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40,
  },
  panel: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  subheading: {
    marginTop: 6,
    marginBottom: 12,
    color: COLORS.muted,
    lineHeight: 20,
  },
  infoStrip: {
    backgroundColor: COLORS.cardAlt,
    borderWidth: 1,
    borderColor: '#bfd4c4',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    gap: 4,
  },
  infoText: {
    color: '#355141',
  },
  infoStrong: {
    fontWeight: '800',
  },
  modeRow: {
    gap: 8,
    marginBottom: 12,
  },
  modeLabel: {
    fontWeight: '800',
    color: '#274231',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },
});
