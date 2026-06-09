import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AVATAR_BG, NAVY } from '../theme/ThemeContext';

interface ScottAvatarProps {
  size?: number;
}

/**
 * Scott's avatar: a simple circle with a navy "S" on a light-green background.
 * Brand colours are fixed (not themed) so Scott looks the same everywhere.
 */
export function ScottAvatar({ size = 40 }: ScottAvatarProps) {
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
      accessibilityLabel="Scott, your trading instructor"
    >
      <Text style={[styles.letter, { fontSize: Math.round(size * 0.5) }]}>S</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: AVATAR_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: NAVY,
    fontWeight: '800',
  },
});
