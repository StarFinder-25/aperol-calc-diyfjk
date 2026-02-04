
import { Platform } from 'react-native';

/**
 * useInterstitialAd hook
 * 
 * IMPORTANT: AdMob is completely disabled in development (__DEV__) and on web.
 * This prevents crashes in Expo Go where react-native-google-mobile-ads is not available.
 * 
 * Production AdMob IDs are stored but not used in development:
 * iOS: ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
 * Android: ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
 */
export function useInterstitialAd() {
  // CRITICAL: Completely disable interstitial ads in development and on web
  // This prevents "RNGoogleMobileAdsModule could not be found" errors in Expo Go
  if (__DEV__ || Platform.OS === 'web') {
    console.log('⚠️ useInterstitialAd: Interstitial ads disabled in development/web');
    return {
      showAd: () => {
        console.log('⚠️ useInterstitialAd: showAd called (no-op in dev/web)');
      },
      isLoaded: false,
    };
  }

  // Production logic would go here
  // Conditionally require 'react-native-google-mobile-ads' and implement ad loading/showing
  // For now, return no-op functions as placeholders
  console.log('⚠️ useInterstitialAd: Production ad logic not yet implemented');
  return {
    showAd: () => {
      console.log('⚠️ useInterstitialAd: showAd called (production placeholder)');
    },
    isLoaded: false,
  };
}
