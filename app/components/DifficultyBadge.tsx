import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Difficulty } from '../data/types';
import { useTheme } from '../theme/ThemeContext';

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  small?: boolean;
}

/** Coloured pill: green = Beginner, amber = Intermediate, red = Advanced. */
export function DifficultyBadge({ difficulty, small }: DifficultyBadgeProps) {
  const { colors } = useTheme();

  const backgroundColor =
    difficulty === 'Beginner'
      ? colors.beginner
      : difficulty === 'Intermediate'
        ? colors.intermediate
        : colors.advanced;

  return (
    <View
      style={[
        styles.badge,
        small && styles.badgeSmall,
        { backgroundColor },
      ]}
    >
      <Text style={[styles.text, { color: colors.badgeText }]}>
        {difficulty}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  badgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  text: {
    fontSize: 14,
    fontWeight: '700',
  },
});
