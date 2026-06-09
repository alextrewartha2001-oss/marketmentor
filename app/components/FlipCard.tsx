import React, { useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeContext';
import { ScottAvatar } from './ScottAvatar';

interface FlipCardProps {
  question: string;
  answer: string;
  /** Optional label for which strategy the question belongs to. */
  topic?: string;
}

/**
 * A flashcard that flips between a question (front) and Scott's answer (back).
 * Tap anywhere on the card to flip it. Pass a unique `key` from the parent to
 * reset the flip state when the card content changes.
 */
export function FlipCard({ question, answer, topic }: FlipCardProps) {
  const { colors } = useTheme();
  const rotation = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = useState(false);

  const flip = () => {
    Animated.spring(rotation, {
      toValue: flipped ? 0 : 180,
      friction: 8,
      tension: 12,
      useNativeDriver: true,
    }).start();
    setFlipped((f) => !f);
  };

  const frontRotateY = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });
  const backRotateY = rotation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const faceStyle = {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  };

  return (
    <Pressable
      onPress={flip}
      accessibilityRole="button"
      accessibilityLabel={
        flipped ? "Scott's answer. Tap to see the question." : 'Question. Tap to see the answer.'
      }
      style={styles.wrapper}
    >
      <View>
        {/* Front: the question */}
        <Animated.View
          style={[
            styles.face,
            faceStyle,
            { transform: [{ perspective: 1000 }, { rotateY: frontRotateY }] },
          ]}
        >
          <Text style={[styles.kicker, { color: colors.accent }]}>
            {topic ? topic.toUpperCase() : 'QUESTION'}
          </Text>
          <Text style={[styles.question, { color: colors.text }]}>
            {question}
          </Text>
          <Text style={[styles.hint, { color: colors.textMuted }]}>
            Tap to see Scott's answer
          </Text>
        </Animated.View>

        {/* Back: Scott's answer */}
        <Animated.View
          style={[
            styles.face,
            styles.faceBack,
            faceStyle,
            { transform: [{ perspective: 1000 }, { rotateY: backRotateY }] },
          ]}
        >
          <View style={styles.answerHeader}>
            <ScottAvatar size={34} />
            <Text style={[styles.answerLabel, { color: colors.accent }]}>
              Scott says
            </Text>
          </View>
          <Text style={[styles.answer, { color: colors.text }]}>{answer}</Text>
          <Text style={[styles.hint, { color: colors.textMuted }]}>
            Tap to flip back
          </Text>
        </Animated.View>
      </View>
    </Pressable>
  );
}

const CARD_HEIGHT = 300;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  face: {
    minHeight: CARD_HEIGHT,
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
  },
  faceBack: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  kicker: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 14,
  },
  question: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 30,
  },
  answerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  answerLabel: {
    fontSize: 15,
    fontWeight: '800',
  },
  answer: {
    fontSize: 17,
    lineHeight: 26,
  },
  hint: {
    fontSize: 14,
    marginTop: 18,
    fontStyle: 'italic',
  },
});
