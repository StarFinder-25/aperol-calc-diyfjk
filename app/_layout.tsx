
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
    // Initialize AdMob only on native platforms where the module is available
    if (Platform.OS !== 'web') {
      try {
        const mobileAds = require('react-native-google-mobile-ads').default;
        mobileAds()
          .initialize()
          .then(() => {
            console.log('AdMob initialized successfully');
          })
          .catch((error: any) => {
            console.error('AdMob initialization error:', error);
          });
      } catch (error) {
        console.warn('react-native-google-mobile-ads module not found. Ads will be disabled.', error);
        // Module not available - continue without ads
      }
    } else {
      console.log('AdMob not initialized: running on web platform');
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
