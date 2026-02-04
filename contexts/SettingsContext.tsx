
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsContextType {
  roundUpBottles: boolean;
  setRoundUpBottles: (value: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

const ROUND_UP_KEY = '@aperolcalc_round_up_bottles';

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [roundUpBottles, setRoundUpBottlesState] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const value = await AsyncStorage.getItem(ROUND_UP_KEY);
      if (value !== null) {
        setRoundUpBottlesState(value === 'true');
        console.log('Round up bottles setting loaded:', value === 'true');
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const setRoundUpBottles = async (value: boolean) => {
    try {
      await AsyncStorage.setItem(ROUND_UP_KEY, value.toString());
      setRoundUpBottlesState(value);
      console.log('Round up bottles setting saved:', value);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  return (
    <SettingsContext.Provider value={{ roundUpBottles, setRoundUpBottles }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
}
