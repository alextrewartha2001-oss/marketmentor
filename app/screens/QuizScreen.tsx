import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from '../navigation/types';
import { getStrategyById, strategies } from '../data/types';
import { FlipCard } from '../components/FlipCard';
import { ScottAvatar } from '../components/ScottAvatar';
import { useTheme } from '../theme/ThemeContext';

type Props = BottomTabScreenProps<RootTabParamList, 'QuizTab'>;

interface DeckCard {
  question: string;
  answer: string;
  topic: string;
}

const MIXED_DECK_SIZE = 10;

const COMPLETION_MESSAGES = [
  "Not bad! Seriously, most people don't get that lot on the first try.",
  "Nice one. This stuff doesn't sink in overnight, so well done.",
  "There you go — you're building real instincts now. Proud of you.",
  'Solid effort. Come back tomorrow and it sticks even better, trust me.',
  "Look at you go. Keep this up and the charts start making sense fast.",
];

function shuffle<T>(input: T[]): T[] {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuizScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const strategyId = route.params?.strategyId;

  const buildDeck = useCallback((): DeckCard[] => {
    if (strategyId) {
      const strategy = getStrategyById(strategyId);
      if (strategy) {
        return strategy.quizCards.map((card) => ({
          question: card.question,
          answer: card.answer,
          topic: strategy.name,
        }));
      }
    }
    // Mixed deck: one random card from each of a shuffled set of strategies.
    return shuffle(strategies)
      .slice(0, MIXED_DECK_SIZE)
      .map((strategy) => {
        const card =
          strategy.quizCards[
            Math.floor(Math.random() * strategy.quizCards.length)
          ];
        return { question: card.question, answer: card.answer, topic: strategy.name };
      });
  }, [strategyId]);

  const [deck, setDeck] = useState<DeckCard[]>(buildDeck);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState(COMPLETION_MESSAGES[0]);

  // Rebuild whenever we switch between a specific strategy and the mixed deck.
  useEffect(() => {
    setDeck(buildDeck());
    setIndex(0);
    setFinished(false);
  }, [buildDeck]);

  const total = deck.length;
  const strategyName = strategyId
    ? getStrategyById(strategyId)?.name
    : undefined;

  const handleNext = () => {
    if (index >= total - 1) {
      setMessage(
        COMPLETION_MESSAGES[
          Math.floor(Math.random() * COMPLETION_MESSAGES.length)
        ],
      );
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
    }
  };

  const restartSameDeck = () => {
    setDeck(buildDeck());
    setIndex(0);
    setFinished(false);
  };

  const switchToMixed = () => {
    if (strategyId) {
      // Drop the strategy filter; the effect rebuilds a mixed deck.
      navigation.setParams({ strategyId: undefined });
    } else {
      restartSameDeck();
    }
  };

  const progress = total > 0 ? index / total : 0;

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safe, { backgroundColor: colors.background }]}
    >
      {finished ? (
        <View style={styles.completion}>
          <ScottAvatar size={72} />
          <Text style={[styles.completeTitle, { color: colors.text }]}>
            Quiz complete!
          </Text>
          <Text style={[styles.completeMessage, { color: colors.text }]}>
            {message}
          </Text>
          <Text style={[styles.completeMeta, { color: colors.textMuted }]}>
            You worked through {total} card{total === 1 ? '' : 's'}.
          </Text>

          <Pressable
            onPress={restartSameDeck}
            style={({ pressed }) => [
              styles.primaryButton,
              { backgroundColor: colors.accent, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.primaryButtonText, { color: colors.onAccent }]}>
              {strategyName ? 'Quiz this one again' : 'Shuffle a new set'}
            </Text>
          </Pressable>

          {strategyName ? (
            <Pressable
              onPress={switchToMixed}
              style={({ pressed }) => [
                styles.secondaryButton,
                { borderColor: colors.accent, opacity: pressed ? 0.7 : 1 },
              ]}
            >
              <Text style={[styles.secondaryButtonText, { color: colors.accent }]}>
                Shuffle all strategies
              </Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <View style={styles.quizArea}>
          <View style={styles.topBlock}>
            <Text style={[styles.kicker, { color: colors.accent }]}>
              {strategyName ? `QUIZ · ${strategyName}` : 'QUIZ · MIXED DECK'}
            </Text>
            <Text style={[styles.counter, { color: colors.textMuted }]}>
              Card {Math.min(index + 1, total)} of {total}
            </Text>
            <View
              style={[styles.progressTrack, { backgroundColor: colors.surfaceAlt }]}
            >
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: colors.accent, width: `${progress * 100}%` },
                ]}
              />
            </View>
          </View>

          {total > 0 ? (
            <FlipCard
              key={index}
              question={deck[index].question}
              answer={deck[index].answer}
              topic={deck[index].topic}
            />
          ) : null}

          <Pressable
            onPress={handleNext}
            style={({ pressed }) => [
              styles.primaryButton,
              styles.nextButton,
              { backgroundColor: colors.accent, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.primaryButtonText, { color: colors.onAccent }]}>
              {index >= total - 1 ? 'Finish' : 'Next card'}
            </Text>
          </Pressable>

          {!strategyName ? null : (
            <Pressable onPress={switchToMixed} style={styles.linkButton}>
              <Text style={[styles.linkText, { color: colors.textMuted }]}>
                Quiz all strategies instead
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  quizArea: {
    flex: 1,
    padding: 20,
  },
  topBlock: {
    marginBottom: 20,
  },
  kicker: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
  },
  counter: {
    fontSize: 14,
    marginTop: 6,
    marginBottom: 10,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  primaryButton: {
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  nextButton: {
    marginTop: 24,
  },
  primaryButtonText: {
    fontSize: 17,
    fontWeight: '800',
  },
  secondaryButton: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1.5,
    marginTop: 12,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
  linkButton: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  completion: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  completeTitle: {
    fontSize: 26,
    fontWeight: '800',
    marginTop: 18,
  },
  completeMessage: {
    fontSize: 18,
    lineHeight: 27,
    textAlign: 'center',
    marginTop: 12,
  },
  completeMeta: {
    fontSize: 14,
    marginTop: 12,
    marginBottom: 28,
  },
});
