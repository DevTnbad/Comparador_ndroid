import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { CompareScreen } from './src/screens/CompareScreen';
import { HistoryScreen } from './src/screens/HistoryScreen';
import { ActionButton } from './src/components/ActionButton';
import { initDatabase } from './src/database/db';
import { COLORS } from './src/constants/colors';

type TabKey = 'compare' | 'history';

export default function App() {
  const [tab, setTab] = useState<TabKey>('compare');
  const [historyVersion, setHistoryVersion] = useState(0);

  useEffect(() => {
    initDatabase().catch((error) => {
      console.error('Erro ao inicializar banco:', error);
    });
  }, []);

  const handleSaved = () => {
    setHistoryVersion((current) => current + 1);
    setTab('history');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Economizar no mercado</Text>
          <Text style={styles.title}>Compara Preço</Text>
          <Text style={styles.subtitle}>
            Compare 2 ou mais produtos por kilo ou litro e descubra o melhor custo-benefício.
          </Text>
        </View>

        <View style={styles.tabBar}>
          <ActionButton
            title="Comparar"
            variant={tab === 'compare' ? 'primary' : 'secondary'}
            onPress={() => setTab('compare')}
            compact
          />
          <ActionButton
            title="Histórico"
            variant={tab === 'history' ? 'primary' : 'secondary'}
            onPress={() => setTab('history')}
            compact
          />
        </View>

        {tab === 'compare' ? (
          <CompareScreen onSaved={handleSaved} />
        ) : (
          <HistoryScreen version={historyVersion} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  header: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 24,
    padding: 18,
    marginBottom: 12,
  },
  eyebrow: {
    color: COLORS.primary,
    fontWeight: '800',
    marginBottom: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 20,
  },
  tabBar: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
});
