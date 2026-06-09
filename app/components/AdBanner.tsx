import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

// ---------------------------------------------------------------------------
// AdMob scaffold (NOT active yet).
//
// MarketMentor is wired up for a banner ad slot but ads are intentionally
// switched off for now. When you're ready to monetise:
//   1. Install the SDK:  npx expo install react-native-google-mobile-ads
//      (or expo-ads-admob on older SDKs)
//   2. Uncomment the import + the <BannerAd /> block below.
//   3. Swap TestIds.BANNER for your real ad unit id.
//   4. Remove the placeholder <View> so only the real banner renders.
//
// import {
//   BannerAd,
//   BannerAdSize,
//   TestIds,
// } from 'react-native-google-mobile-ads';
// ---------------------------------------------------------------------------

/** Placeholder banner shown between strategy cards. Ads are not active yet. */
export function AdBanner() {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { borderColor: colors.border, backgroundColor: colors.surfaceAlt },
      ]}
      accessibilityLabel="Advertisement placeholder"
    >
      <Text style={[styles.label, { color: colors.textMuted }]}>
        ADVERTISEMENT
      </Text>
      <Text style={[styles.note, { color: colors.textMuted }]}>
        AdBanner slot — ads aren't switched on yet
      </Text>

      {/*
      <BannerAd
        unitId={TestIds.BANNER}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
      />
      */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 64,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  note: {
    fontSize: 14,
    marginTop: 4,
  },
});
