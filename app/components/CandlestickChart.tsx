import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Line,
  Polyline,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import type { ChartType } from '../data/types';
import { ACCENT, useTheme } from '../theme/ThemeContext';

const UP = ACCENT;
const DOWN = '#E5484D';

// [open, high, low, close]
type Candle = [number, number, number, number];

interface HLine {
  value: number;
  label: string;
}

interface Overlay {
  role: 'fast' | 'slow' | 'trend';
  // points as [candleIndex, price]
  points: Array<[number, number]>;
}

interface ChartSpec {
  candles: Candle[];
  hlines: HLine[];
  overlays: Overlay[];
  caption: string;
}

// Hardcoded, hand-tuned data so every chart type reads as a distinct lesson.
const SPECS: Record<ChartType, ChartSpec> = {
  breakout: {
    candles: [
      [50, 54, 48, 52],
      [52, 55, 50, 51],
      [51, 54, 49, 53],
      [53, 55, 51, 52],
      [52, 54, 50, 53],
      [53, 56, 51, 54],
      [54, 55, 52, 53],
      [53, 63, 52, 62],
      [62, 68, 60, 67],
      [67, 73, 65, 71],
    ],
    hlines: [{ value: 55, label: 'Resistance' }],
    overlays: [],
    caption: 'Price coils up quietly, then breaks out above resistance.',
  },
  crossover: {
    candles: [
      [50, 53, 48, 49],
      [49, 51, 46, 47],
      [47, 49, 44, 45],
      [45, 49, 43, 48],
      [48, 53, 47, 52],
      [52, 57, 51, 56],
      [56, 61, 55, 60],
      [60, 64, 58, 63],
    ],
    hlines: [],
    overlays: [
      {
        role: 'fast',
        points: [
          [0, 51],
          [1, 49],
          [2, 47],
          [3, 47],
          [4, 50],
          [5, 54],
          [6, 58],
          [7, 61],
        ],
      },
      {
        role: 'slow',
        points: [
          [0, 52],
          [1, 51],
          [2, 50],
          [3, 49],
          [4, 49],
          [5, 50],
          [6, 52],
          [7, 54],
        ],
      },
    ],
    caption: 'The fast average (green) crosses up through the slow one (grey).',
  },
  retracement: {
    candles: [
      [40, 45, 39, 44],
      [44, 50, 43, 49],
      [49, 56, 48, 55],
      [55, 58, 54, 56],
      [56, 57, 50, 51],
      [51, 52, 47, 48],
      [48, 53, 47, 52],
      [52, 58, 51, 57],
      [57, 63, 56, 62],
    ],
    hlines: [{ value: 48, label: 'Pullback' }],
    overlays: [],
    caption: 'Price pulls back to the level, then resumes the trend higher.',
  },
  range: {
    candles: [
      [48, 52, 46, 50],
      [50, 60, 49, 58],
      [58, 69, 57, 67],
      [67, 70, 64, 65],
      [65, 66, 55, 57],
      [57, 58, 47, 48],
      [48, 51, 46, 49],
      [49, 60, 48, 59],
      [59, 69, 58, 66],
      [66, 70, 62, 64],
    ],
    hlines: [
      { value: 70, label: 'Resistance' },
      { value: 46, label: 'Support' },
    ],
    overlays: [],
    caption: 'Price bounces between support and resistance.',
  },
  momentum: {
    candles: [
      [40, 44, 39, 43],
      [43, 48, 42, 47],
      [47, 52, 46, 51],
      [51, 56, 50, 55],
      [55, 61, 54, 60],
      [60, 65, 58, 64],
      [64, 70, 63, 69],
      [69, 75, 68, 74],
      [74, 80, 72, 79],
    ],
    hlines: [],
    overlays: [
      {
        role: 'trend',
        points: [
          [0, 40],
          [8, 79],
        ],
      },
    ],
    caption: 'Strong, steady momentum pushing in one direction.',
  },
};

const VIEW_W = 320;
const VIEW_H = 180;
const PAD_L = 12;
const PAD_R = 52; // room for the level labels on the right
const PAD_T = 14;
const PAD_B = 16;

interface CandlestickChartProps {
  chartType: ChartType;
}

export function CandlestickChart({ chartType }: CandlestickChartProps) {
  const { colors } = useTheme();
  const spec = SPECS[chartType];

  // Determine the price range across everything we draw.
  const prices: number[] = [];
  spec.candles.forEach(([, h, l]) => {
    prices.push(h, l);
  });
  spec.hlines.forEach((line) => prices.push(line.value));
  spec.overlays.forEach((o) => o.points.forEach(([, p]) => prices.push(p)));

  const rawMin = Math.min(...prices);
  const rawMax = Math.max(...prices);
  const margin = (rawMax - rawMin) * 0.08 || 1;
  const min = rawMin - margin;
  const max = rawMax + margin;

  const innerW = VIEW_W - PAD_L - PAD_R;
  const innerH = VIEW_H - PAD_T - PAD_B;
  const n = spec.candles.length;
  const slot = innerW / n;
  const bodyW = slot * 0.54;

  const centerX = (i: number) => PAD_L + slot * (i + 0.5);
  const priceToY = (p: number) =>
    PAD_T + (1 - (p - min) / (max - min)) * innerH;

  const overlayColor = (role: Overlay['role']) =>
    role === 'slow' ? colors.textMuted : ACCENT;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <Svg width="100%" height={VIEW_H} viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}>
        {/* Structure lines (support / resistance / pullback levels) */}
        {spec.hlines.map((line) => {
          const y = priceToY(line.value);
          return (
            <React.Fragment key={line.label}>
              <Line
                x1={PAD_L}
                y1={y}
                x2={PAD_L + innerW}
                y2={y}
                stroke={colors.textMuted}
                strokeWidth={1.25}
                strokeDasharray="6 4"
              />
              <SvgText
                x={PAD_L + innerW + 6}
                y={y + 4}
                fill={colors.textMuted}
                fontSize={11}
                fontWeight="600"
              >
                {line.label}
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* Candles */}
        {spec.candles.map(([o, h, l, c], i) => {
          const x = centerX(i);
          const up = c >= o;
          const color = up ? UP : DOWN;
          const yHigh = priceToY(h);
          const yLow = priceToY(l);
          const yOpen = priceToY(o);
          const yClose = priceToY(c);
          const bodyTop = Math.min(yOpen, yClose);
          const bodyHeight = Math.max(Math.abs(yClose - yOpen), 2);
          return (
            <React.Fragment key={i}>
              <Line
                x1={x}
                y1={yHigh}
                x2={x}
                y2={yLow}
                stroke={color}
                strokeWidth={1.5}
              />
              <Rect
                x={x - bodyW / 2}
                y={bodyTop}
                width={bodyW}
                height={bodyHeight}
                rx={1.5}
                fill={color}
              />
            </React.Fragment>
          );
        })}

        {/* Overlay lines (moving averages / trend line) */}
        {spec.overlays.map((overlay, idx) => {
          const points = overlay.points
            .map(([i, p]) => `${centerX(i)},${priceToY(p)}`)
            .join(' ');
          return (
            <Polyline
              key={`${overlay.role}-${idx}`}
              points={points}
              fill="none"
              stroke={overlayColor(overlay.role)}
              strokeWidth={2}
              strokeDasharray={overlay.role === 'trend' ? '6 5' : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          );
        })}
      </Svg>

      <Text style={[styles.caption, { color: colors.textMuted }]}>
        {spec.caption}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 10,
  },
  caption: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    fontStyle: 'italic',
  },
});
