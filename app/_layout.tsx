
import React, { useEffect } from 'react';
import { useColorScheme, Alert, Platform } from 'react-native';
import { useFonts } from 'expo-font';
import { useNetworkState } from 'expo-network';
import { StatusBar } from 'expo-status-bar';
import { SystemBars } from 'react-native-edge-to-edge';
import { Stack } from 'expo-router';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  DarkTheme,
  DefaultTheme,
  Theme,
  ThemeProvider,
} from '@react-navigation/native';
import { WidgetProvider } from '@/contexts/WidgetContext';
import { ProProvider } from '@/contexts/ProContext';
import { SettingsProvider } from '@/contexts/SettingsContext';
import { AdProvider } from '@/contexts/AdContext';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const { isConnected } = useNetworkState();

  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  useEffect(() => {
    // CRITICAL: Completely disable AdMob initialization in development and on web
    // This prevents "RNGoogleMobileAdsModule could not be found" errors in Expo Go
    if (__DEV__ || Platform.OS === 'web') {
      console.log('⚠️ AdMob initialization skipped in development or on web');
      return;
    }

    // Production AdMob initialization would go here
    // Conditionally require 'react-native-google-mobile-ads' and call mobileAds().initialize()
    try {
      const mobileAds = require('react-native-google-mobile-ads').default;
      mobileAds()
        .initialize()
        .then(() => {
          console.log('✅ AdMob initialized successfully (production)');
        })
        .catch((error: any) => {
          console.error('❌ AdMob initialization error:', error);
        });
    } catch (error) {
      console.warn('⚠️ AdMob initialization failed or module not available:', error);
    }
  }, []);

  if (!loaded) {
    return null;
  }

  const theme: Theme = {
    ...(colorScheme === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(colorScheme === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      primary: '#FF6B35',
      background: '#FFF8F3',
      card: '#FFFFFF',
      text: '#2C2C2C',
      border: '#FFE4D6',
      notification: '#FF8C42',
    },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={theme}>
        <WidgetProvider>
          <ProProvider>
            <SettingsProvider>
              <AdProvider>
                <SystemBars style="auto" />
                <Stack
                  screenOptions={{
                    headerShown: false,
                  }}
                >
                  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                  <Stack.Screen name="results" options={{ headerShown: false }} />
                  <Stack.Screen name="+not-found" />
                </Stack>
                <StatusBar style="auto" />
              </AdProvider>
            </SettingsProvider>
          </ProProvider>
        </WidgetProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
