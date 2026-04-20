import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useHistory } from '../hooks/useHistory';
import { COLORS } from '../constants/colors';
import { EmptyState } from '../components/EmptyState';
import { formatCurrency } from '../utils/formatters';
import { clearComparisons } from '../database/comparisonRepository';
import { ActionButton } from '../components/ActionButton';

interface Props {
  version: number;
}

export function HistoryScreen({ version }: Props) {
  const { records, loading, reload } = useHistory(version);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  async function handleClear() {
    Alert.alert('Limpar histórico', 'Deseja apagar todas as comparações salvas?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar',
        style: 'destructive',
        onPress: async () => {
          await clearComparisons();
          await reload();
        },
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.toolbar}>
        <Text style={styles.heading}>Histórico</Text>
        <Text style={styles.subheading}>Comparações salvas localmente em SQLite.</Text>
        <ActionButton title="Apagar histórico" variant="danger" compact onPress={handleClear} />
      </View>

      {loading ? (
        <View style={styles.panel}><Text style={styles.loading}>Carregando histórico...</Text></View>
      ) : records.length === 0 ? (
        <EmptyState title="Histórico vazio" subtitle="As comparações salvas aparecerão aqui." />
      ) : (
        records.map((record) => {
          const best = record.items[0];
          const isExpanded = expandedId === record.id;

          return (
            <View key={record.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    {record.comparisonType === 'litro' ? 'Comparação por litro' : 'Comparação por kilo'}
                  </Text>
                  <Text style={styles.cardSub}>
                    {new Date(record.createdAt).toLocaleString('pt-BR')}
                  </Text>
                </View>
                <Pressable onPress={() => setExpandedId(isExpanded ? null : record.id)}>
                  <Text style={styles.expand}>{isExpanded ? 'Ocultar' : 'Ver detalhes'}</Text>
                </Pressable>
              </View>

              <View style={styles.summaryGrid}>
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Itens</Text>
                  <Text style={styles.summaryValue}>{record.items.length}</Text>
                </View>
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Melhor opção</Text>
                  <Text style={styles.summaryValue}>{best?.name || '-'}</Text>
                </View>
                <View style={styles.summaryBox}>
                  <Text style={styles.summaryLabel}>Custo unidade</Text>
                  <Text style={styles.summaryValue}>{best ? `${formatCurrency(best.unitCost)}/${best.unitShort}` : '-'}</Text>
                </View>
              </View>

              {isExpanded ? (
                <View style={styles.itemsWrap}>
                  {record.items.map((item, index) => (
                    <View key={`${record.id}-${item.id}-${index}`} style={styles.itemCard}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemMeta}>Posição: {item.isTie ? item.tieLabel : `${item.rank}º lugar`}</Text>
                      <Text style={styles.itemMeta}>Quantidade: {item.displayAmount}</Text>
                      <Text style={styles.itemMeta}>Preço: {item.displayPrice}</Text>
                      <Text style={styles.itemMeta}>Custo/unidade: {formatCurrency(item.unitCost)}/{item.unitShort}</Text>
                      {item.store ? <Text style={styles.itemMeta}>Estabelecimento: {item.store}</Text> : null}
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 40,
  },
  toolbar: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    gap: 8,
  },
  panel: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  subheading: {
    color: COLORS.muted,
  },
  loading: {
    color: COLORS.muted,
  },
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  cardSub: {
    marginTop: 4,
    color: COLORS.muted,
  },
  expand: {
    color: COLORS.primary,
    fontWeight: '800',
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: COLORS.cardAlt,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    padding: 12,
  },
  summaryLabel: {
    color: COLORS.muted,
    fontSize: 12,
  },
  summaryValue: {
    marginTop: 5,
    fontWeight: '800',
    color: '#234031',
  },
  itemsWrap: {
    marginTop: 12,
    gap: 8,
  },
  itemCard: {
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 16,
    backgroundColor: '#fcfefd',
    padding: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1d3527',
    marginBottom: 6,
  },
  itemMeta: {
    color: '#2e4a39',
    marginTop: 3,
  },
});
