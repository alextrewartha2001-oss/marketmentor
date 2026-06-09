import React, { useLayoutEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { HomeStackParamList, RootTabParamList } from '../navigation/types';
import { explanationParagraphs, getStrategyById } from '../data/types';
import { CandlestickChart } from '../components/CandlestickChart';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { ScottAvatar } from '../components/ScottAvatar';
import { useTheme } from '../theme/ThemeContext';

type Props = NativeStackScreenProps<HomeStackParamList, 'StrategyDetail'>;

export function StrategyDetailScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const strategy = getStrategyById(route.params.strategyId);

  useLayoutEffect(() => {
    navigation.setOptions({ title: strategy?.name ?? 'Strategy' });
  }, [navigation, strategy]);

  if (!strategy) {
    return (
      <View
        style={[styles.missing, { backgroundColor: colors.background }]}
      >
        <Text style={{ color: colors.text, fontSize: 16 }}>
          Hmm, couldn't find that strategy.
        </Text>
      </View>
    );
  }

  const paragraphs = explanationParagraphs(strategy);

  const goToQuiz = () => {
    navigation
      .getParent<BottomTabNavigationProp<RootTabParamList>>()
      ?.navigate('QuizTab', { strategyId: strategy.id });
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Title block */}
      <View style={styles.titleBlock}>
        <Text style={[styles.name, { color: colors.text }]}>
          {strategy.name}
        </Text>
        <View style={styles.badgeRow}>
          <DifficultyBadge difficulty={strategy.difficulty} />
          <View style={[styles.tag, { backgroundColor: colors.surfaceAlt }]}>
            <Text style={[styles.tagText, { color: colors.accent }]}>
              {strategy.market}
            </Text>
          </View>
          <Text style={[styles.timeframe, { color: colors.textMuted }]}>
            {strategy.timeframe}
          </Text>
        </View>
      </View>

      {/* Chart */}
      <CandlestickChart chartType={strategy.chartType} />

      {/* Scott's explanation */}
      <View style={styles.sectionHeader}>
        <ScottAvatar size={36} />
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Scott explains
        </Text>
      </View>
      {paragraphs.map((para, i) => (
        <Text key={i} style={[styles.paragraph, { color: colors.text }]}>
          {para}
        </Text>
      ))}

      {/* The Rules */}
      <Text style={[styles.rulesTitle, { color: colors.text }]}>The Rules</Text>
      <View
        style={[
          styles.rulesCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {strategy.rules.map((rule, i) => (
          <View key={i} style={styles.ruleRow}>
            <View style={[styles.ruleNum, { backgroundColor: colors.accent }]}>
              <Text style={[styles.ruleNumText, { color: colors.onAccent }]}>
                {i + 1}
              </Text>
            </View>
            <Text style={[styles.ruleText, { color: colors.text }]}>{rule}</Text>
          </View>
        ))}
      </View>

      {/* Scott's tip — sticky note */}
      <View
        style={[
          styles.tip,
          { backgroundColor: colors.tipBackground, borderColor: colors.tipBorder },
        ]}
      >
        <Text style={[styles.tipLabel, { color: colors.tipLabel }]}>
          📌 SCOTT'S TIP
        </Text>
        <Text style={[styles.tipText, { color: colors.tipText }]}>
          {strategy.scottTip}
        </Text>
      </View>

      {/* Test yourself */}
      <Pressable
        onPress={goToQuiz}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.quizButton,
          { backgroundColor: colors.accent, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.quizButtonText, { color: colors.onAccent }]}>
          Test yourself on this strategy →
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 36,
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    marginBottom: 16,
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '700',
  },
  timeframe: {
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 14,
  },
  rulesTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 12,
  },
  rulesCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  ruleNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  ruleNumText: {
    fontSize: 14,
    fontWeight: '800',
  },
  ruleText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  tip: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 18,
    marginTop: 22,
  },
  tipLabel: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  quizButton: {
    marginTop: 24,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  quizButtonText: {
    fontSize: 17,
    fontWeight: '800',
  },
});
