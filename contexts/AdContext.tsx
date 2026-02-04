
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AdContextType {
  calculationCount: number;
  incrementCalculationCount: () => void;
  shouldShowInterstitial: boolean;
  resetInterstitialFlag: () => void;
}

const AdContext = createContext<AdContextType | undefined>(undefined);

const CALCULATION_COUNT_KEY = '@aperolcalc_calculation_count';

export function AdProvider({ children }: { children: ReactNode }) {
  const [calculationCount, setCalculationCount] = useState(0);
  const [shouldShowInterstitial, setShouldShowInterstitial] = useState(false);

  useEffect(() => {
    loadCalculationCount();
  }, []);

  const loadCalculationCount = async () => {
    try {
      const value = await AsyncStorage.getItem(CALCULATION_COUNT_KEY);
      if (value !== null) {
        setCalculationCount(parseInt(value, 10));
      }
    } catch (error) {
      console.error('Error loading calculation count:', error);
    }
  };

  const incrementCalculationCount = async () => {
    const newCount = calculationCount + 1;
    setCalculationCount(newCount);
    
    try {
      await AsyncStorage.setItem(CALCULATION_COUNT_KEY, newCount.toString());
      console.log('Calculation count incremented:', newCount);
      
      // Show interstitial every 2 calculations
      if (newCount % 2 === 0) {
        setShouldShowInterstitial(true);
        console.log('Interstitial ad should be shown');
      }
    } catch (error) {
      console.error('Error saving calculation count:', error);
    }
  };

  const resetInterstitialFlag = () => {
    setShouldShowInterstitial(false);
  };

  return (
    <AdContext.Provider 
      value={{ 
        calculationCount, 
        incrementCalculationCount, 
        shouldShowInterstitial, 
        resetInterstitialFlag 
      }}
    >
      {children}
    </AdContext.Provider>
  );
}

export function useAds() {
  const context = useContext(AdContext);
  if (!context) {
    throw new Error('useAds must be used within AdProvider');
  }
  return context;
}
