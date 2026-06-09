import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../navigation/types';
import {
  MARKET_FILTERS,
  strategies,
  type Market,
  type Strategy,
} from '../data/types';
import { AdBanner } from '../components/AdBanner';
import { ScottAvatar } from '../components/ScottAvatar';
import { StrategyCard } from '../components/StrategyCard';
import { useTheme } from '../theme/ThemeContext';

type Props = NativeStackScreenProps<HomeStackParamList, 'Library'>;

type MarketFilter = 'All' | Market;

type ListItem =
  | { type: 'card'; strategy: Strategy }
  | { type: 'ad'; id: string };

export function HomeScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [market, setMarket] = useState<MarketFilter>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return strategies.filter((s) => {
      const marketMatch =
        market === 'All' || s.market === market || s.market === 'All';
      const queryMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.scottTeaser.toLowerCase().includes(q) ||
        s.market.toLowerCase().includes(q);
      return marketMatch && queryMatch;
    });
  }, [query, market]);

  // Drop an ad placeholder in after every third card.
  const listData = useMemo<ListItem[]>(() => {
    const items: ListItem[] = [];
    filtered.forEach((strategy, i) => {
      items.push({ type: 'card', strategy });
      if ((i + 1) % 3 === 0) {
        items.push({ type: 'ad', id: `ad-${strategy.id}` });
      }
    });
    return items;
  }, [filtered]);

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <ScottAvatar size={44} />
          <View style={styles.titleTextWrap}>
            <Text style={[styles.title, { color: colors.text }]}>
              MarketMentor
            </Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>
              Trading strategies, explained by Scott
            </Text>
          </View>
        </View>

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search strategies..."
          placeholderTextColor={colors.textMuted}
          style={[
            styles.search,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          returnKeyType="search"
          clearButtonMode="while-editing"
          autoCorrect={false}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {MARKET_FILTERS.map((filter) => {
            const active = filter === market;
            return (
              <Pressable
                key={filter}
                onPress={() => setMarket(filter)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.accent : colors.surfaceAlt,
                    borderColor: active ? colors.accent : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? colors.onAccent : colors.text },
                  ]}
                >
                  {filter}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={listData}
        keyExtractor={(item) =>
          item.type === 'card' ? item.strategy.id : item.id
        }
        renderItem={({ item }) =>
          item.type === 'ad' ? (
            <AdBanner />
          ) : (
            <StrategyCard
              strategy={item.strategy}
              onPress={() =>
                navigation.navigate('StrategyDetail', {
                  strategyId: item.strategy.id,
                })
              }
            />
          )
        }
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyText, { color: colors.textMuted }]}>
              No strategies match that. Try another search or filter.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  titleTextWrap: {
    flex: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  search: {
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  chips: {
    gap: 8,
    paddingVertical: 12,
    paddingRight: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 24,
  },
  empty: {
    paddingTop: 60,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
