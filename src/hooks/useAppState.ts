import { useEffect } from 'react';
import { AppState } from 'react-native';

export const useAppState = (onBackground: () => void) => {
  useEffect(() => {
    const sub = AppState.addEventListener('change', s => {
      if (s === 'background') onBackground();
    });
    return () => sub.remove();
  }, []);
};