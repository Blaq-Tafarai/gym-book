import { ThemeMode } from '@/types';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export type ThemeColors = {
  background: string;
  card: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  border: string;
  success: string;
  error: string;
  warning: string;
};

const lightTheme: ThemeColors = {
  background: '#FFFFFF',
  card: '#F8F9FA',
  text: '#1A1A1A',
  textSecondary: '#6B7280',
  primary: '#FF6B35',
  secondary: '#F7931E',
  border: '#E5E7EB',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
};

const darkTheme: ThemeColors = {
  background: '#0F172A',
  card: '#1E293B',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  primary: '#FF6B35',
  secondary: '#F7931E',
  border: '#334155',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
};

export type ThemeContextType = {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
};

const STORAGE_KEY = '@fitness_theme' as const;

export const [ThemeProvider, useTheme] = createContextHook(() => {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>((systemColorScheme as ThemeMode) || 'light');

  const loadTheme = useCallback(async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTheme) {
        setMode(savedTheme as ThemeMode);
      }
    } catch (error) {
      console.error('Failed to load theme:', error);
    }
  }, []);

  useEffect(() => {
    loadTheme();
  }, [loadTheme]);

  const setThemeMode = useCallback(async (newMode: ThemeMode) => {
    setMode(newMode);
    await AsyncStorage.setItem(STORAGE_KEY, newMode);
  }, []);

  const toggleTheme = useCallback(() => {
    const newMode: ThemeMode = mode === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
  }, [mode, setThemeMode]);

  const colors = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode]);

  return useMemo(() => ({
    mode,
    colors,
    toggleTheme,
    setThemeMode,
  }), [mode, colors, toggleTheme, setThemeMode]);
});