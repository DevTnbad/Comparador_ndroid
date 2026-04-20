import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProductCalculated } from '../types/product';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { getHeatPalette } from '../utils/comparison';

interface Props {
  item: ProductCalculated;
  index: number;
  total: number;
}

export function ResultCard({ item, index, total }: Props) {
  const palette = getHeatPalette(index, total);
  const isWinner = item.rank === 1;
  const titleRank = item.isTie ? item.tieLabel : `${item.rank}º lugar`;
  const showSavings = index === 0 && (!item.isTie || !!item.savingsVsSecond || !!item.savingsVsMostExpensive);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
        },
      ]}
    >
      {isWinner ? <Text style={styles.badge}>Mais vantajoso</Text> : null}

      <View style={styles.top}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={[styles.rankPill, { backgroundColor: palette.pillColor }]}>
          <Text style={styles.rankText}>{titleRank}</Text>
        </View>
      </View>

      <View style={styles.metaList}>
        <Text style={styles.meta}><Text style={styles.strong}>Peso/Volume:</Text> {item.displayAmount}</Text>
        <Text style={styles.meta}><Text style={styles.strong}>Preço:</Text> {item.displayPrice}</Text>
        {item.store ? <Text style={styles.meta}><Text style={styles.strong}>Estabelecimento:</Text> {item.store}</Text> : null}
        <Text style={styles.meta}>
          <Text style={styles.strong}>
            {item.unitShort === 'L' ? 'Custo por litro:' : 'Custo por kilo:'}
          </Text>{' '}
          {formatCurrency(item.unitCost)}/{item.unitShort}
        </Text>
      </View>

      {showSavings ? (
        <View style={styles.savings}>
          {typeof item.savingsVsSecond === 'number' ? (
            <Text style={styles.savingsText}>Economia: {formatPercent(item.savingsVsSecond)}</Text>
          ) : null}
          {typeof item.savingsVsMostExpensive === 'number' ? (
            <Text style={styles.savingsText}>Economia vs mais caro: {formatPercent(item.savingsVsMostExpensive)}</Text>
          ) : null}
          {item.isTie && !item.savingsVsSecond && !item.savingsVsMostExpensive ? (
            <Text style={styles.savingsText}>Mesmo custo por unidade entre os melhores itens.</Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    marginBottom: 8,
    backgroundColor: '#dff4e4',
    color: '#1f7a3d',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 999,
    fontWeight: '800',
    fontSize: 12,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    alignItems: 'flex-start',
  },
  name: {
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    color: '#163021',
  },
  rankPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  rankText: {
    fontWeight: '800',
    fontSize: 12,
    color: '#274231',
  },
  metaList: {
    gap: 7,
    marginTop: 10,
  },
  meta: {
    color: '#2e4a39',
    lineHeight: 20,
  },
  strong: {
    fontWeight: '800',
  },
  savings: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.08)',
    gap: 5,
  },
  savingsText: {
    fontWeight: '700',
    color: '#1f7a3d',
  },
});
