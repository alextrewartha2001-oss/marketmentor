import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  accent: string;
  accentSoft: string;
  onAccent: string;
  beginner: string;
  intermediate: string;
  advanced: string;
  badgeText: string;
  // Sticky-note tip colours are intentionally fixed across themes so the
  // callout always reads like a physical yellow note.
  tipBackground: string;
  tipBorder: string;
  tipText: string;
  tipLabel: string;
}

// Brand constants — Scott's avatar and the core palette stay consistent in
// both light and dark mode so the app always feels like the same product.
export const NAVY = '#1a1a2e';
export const ACCENT = '#1D9E75';
export const AVATAR_BG = '#D9F2E6';

const lightColors: ThemeColors = {
  background: '#F2F4F7',
  surface: '#FFFFFF',
  surfaceAlt: '#EAEDF2',
  text: NAVY,
  textMuted: '#5A5F6B',
  border: '#E2E6EC',
  primary: NAVY,
  accent: ACCENT,
  accentSoft: AVATAR_BG,
  onAccent: '#FFFFFF',
  beginner: ACCENT,
  intermediate: '#E0921A',
  advanced: '#E5484D',
  badgeText: '#FFFFFF',
  tipBackground: '#FFF7D6',
  tipBorder: '#EBD98C',
  tipText: '#4A4528',
  tipLabel: '#B07D0A',
};

const darkColors: ThemeColors = {
  background: '#121226',
  surface: '#1E1E38',
  surfaceAlt: '#2A2A48',
  text: '#F2F3F7',
  textMuted: '#A2A6B5',
  border: '#2F2F50',
  primary: NAVY,
  accent: ACCENT,
  accentSoft: AVATAR_BG,
  onAccent: '#FFFFFF',
  beginner: ACCENT,
  intermediate: '#E0921A',
  advanced: '#E5484D',
  badgeText: '#FFFFFF',
  tipBackground: '#FFF7D6',
  tipBorder: '#EBD98C',
  tipText: '#4A4528',
  tipLabel: '#B07D0A',
};

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = '@marketmentor/themeMode';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [override, setOverride] = useState<ThemeMode | null>(null);

  // Load any saved preference once on startup.
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (active && (stored === 'light' || stored === 'dark')) {
          setOverride(stored);
        }
      })
      .catch(() => {
        /* ignore storage errors — fall back to system theme */
      });
    return () => {
      active = false;
    };
  }, []);

  const mode: ThemeMode =
    override ?? (systemScheme === 'dark' ? 'dark' : 'light');

  const toggleTheme = useCallback(() => {
    setOverride((current) => {
      const effective = current ?? (systemScheme === 'dark' ? 'dark' : 'light');
      const next: ThemeMode = effective === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(STORAGE_KEY, next).catch(() => {
        /* ignore storage errors — toggle still applies for this session */
      });
      return next;
    });
  }, [systemScheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      isDark: mode === 'dark',
      colors: mode === 'dark' ? darkColors : lightColors,
      toggleTheme,
    }),
    [mode, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}
