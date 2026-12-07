import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { setDesignThemeColors } from '@/constants/design';

export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  surface: string;
  field: string;
  ink: string;
  muted: string;
  divider: string;
  coral: string;
  subtle: string;
  onAccent: string;
};

// Add future seasonal palettes here and they will automatically be available to Settings.
export const themes: Record<ThemeMode, { label: string; colors: ThemeColors }> = {
  light: {
    label: 'Light',
    colors: { background: '#FFFFFF', surface: '#FFFEFA', field: '#F7F3EB', ink: '#222D40', muted: '#747985', divider: '#DDDCD5', coral: '#FC3844', subtle: '#F2E4E5', onAccent: '#FFFFFF' },
  },
  dark: {
    label: 'Dark',
    colors: { background: '#12151C', surface: '#1B202A', field: '#272D38', ink: '#F5F3EE', muted: '#A6ABB5', divider: '#3A414C', coral: '#FC3844', subtle: '#38272D', onAccent: '#FFFFFF' },
  },
};

type ThemeContextValue = { mode: ThemeMode; colors: ThemeColors; setMode: (mode: ThemeMode) => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_STORAGE_KEY = 'snachit.theme-mode';

export function ThemeProvider({ children }: PropsWithChildren) {
  const [mode, setModeState] = useState<ThemeMode>('light');

  useEffect(() => {
    let mounted = true;
    void AsyncStorage.getItem(THEME_STORAGE_KEY).then((savedMode) => {
      if (mounted && (savedMode === 'light' || savedMode === 'dark')) setModeState(savedMode);
    }).catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  const setMode = useCallback((nextMode: ThemeMode) => {
    setModeState(nextMode);
    void AsyncStorage.setItem(THEME_STORAGE_KEY, nextMode).catch(() => undefined);
  }, []);

  setDesignThemeColors(themes[mode].colors);
  const value = useMemo(() => ({ mode, colors: themes[mode].colors, setMode }), [mode, setMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useAppTheme must be used inside ThemeProvider');
  return value;
}
