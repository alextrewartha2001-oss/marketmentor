import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Strategy } from '../data/types';
import { useTheme } from '../theme/ThemeContext';
import { DifficultyBadge } from './DifficultyBadge';
import { ScottAvatar } from './ScottAvatar';

interface StrategyCardProps {
  strategy: Strategy;
  onPress: () => void;
}

export function StrategyCard({ strategy, onPress }: StrategyCardProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${strategy.name}, ${strategy.difficulty} ${strategy.market} strategy`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {strategy.name}
        </Text>
        <DifficultyBadge difficulty={strategy.difficulty} small />
      </View>

      <View style={styles.metaRow}>
        <View style={[styles.tag, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.tagText, { color: colors.accent }]}>
            {strategy.market}
          </Text>
        </View>
        <Text style={[styles.metaText, { color: colors.textMuted }]}>
          {strategy.timeframe}
        </Text>
      </View>

      <View style={styles.teaserRow}>
        <ScottAvatar size={30} />
        <Text style={[styles.teaser, { color: colors.textMuted }]} numberOfLines={3}>
          {strategy.scottTeaser}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '700',
  },
  metaText: {
    fontSize: 14,
  },
  teaserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  teaser: {
    flex: 1,
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
