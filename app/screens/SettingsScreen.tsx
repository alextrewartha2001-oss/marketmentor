import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScottAvatar } from '../components/ScottAvatar';
import { strategies } from '../data/types';
import { ACCENT, useTheme } from '../theme/ThemeContext';

const ABOUT_SCOTT = [
  "G'day, I'm Scott. I've been trading for the better part of fifteen years — forex, stocks, a bit of crypto when it came along. I've blown up an account or two early on, so I get how steep the learning curve feels.",
  'I built MarketMentor because most trading guides are written to sound clever, not to actually teach you. That always wound me up. So in here I talk to you like we are sitting in a café — plain English, and any jargon gets explained on the spot.',
  "No get-rich-quick nonsense, no signals to follow blindly. Just the strategies themselves, how they work, and honest notes on where they trip people up. Take your time. It clicks — I promise.",
];

export function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.screenTitle, { color: colors.text }]}>
          Settings
        </Text>

        {/* Appearance */}
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          APPEARANCE
        </Text>
        <View
          style={[
            styles.row,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.rowTextWrap}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Dark mode
            </Text>
            <Text style={[styles.rowSubtitle, { color: colors.textMuted }]}>
              {isDark ? 'On — easy on the eyes' : 'Off — bright and clean'}
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#C7CCD6', true: ACCENT }}
            thumbColor="#FFFFFF"
            ios_backgroundColor="#C7CCD6"
          />
        </View>

        {/* About Scott */}
        <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
          ABOUT SCOTT
        </Text>
        <View
          style={[
            styles.aboutCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.aboutHeader}>
            <ScottAvatar size={64} />
            <View style={styles.aboutHeaderText}>
              <Text style={[styles.aboutName, { color: colors.text }]}>
                Scott
              </Text>
              <Text style={[styles.aboutRole, { color: colors.accent }]}>
                Your trading instructor
              </Text>
            </View>
          </View>
          {ABOUT_SCOTT.map((para, i) => (
            <Text
              key={i}
              style={[styles.aboutParagraph, { color: colors.text }]}
            >
              {para}
            </Text>
          ))}
        </View>

        <Text style={[styles.footer, { color: colors.textMuted }]}>
          MarketMentor · {strategies.length} strategies · v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 26,
  },
  rowTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  rowTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  rowSubtitle: {
    fontSize: 14,
    marginTop: 3,
  },
  aboutCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  aboutHeaderText: {
    flex: 1,
  },
  aboutName: {
    fontSize: 22,
    fontWeight: '800',
  },
  aboutRole: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  aboutParagraph: {
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 14,
  },
  footer: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 28,
  },
});
