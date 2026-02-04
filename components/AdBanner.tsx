
import React from 'react';
import { Platform } from 'react-native';
import { usePro } from '@/contexts/ProContext';

/**
 * AdBanner component
 * 
 * IMPORTANT: AdMob is completely disabled in development (__DEV__) and on web.
 * This prevents crashes in Expo Go where react-native-google-mobile-ads is not available.
 * 
 * Production AdMob IDs are stored but not used in development:
 * iOS: ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
 * Android: ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
 */
export default function AdBanner() {
  const { isProUser } = usePro();

  // Don't show ads for pro users
  if (isProUser) {
    return null;
  }

  // CRITICAL: Completely disable ads in development and on web
  // This prevents "RNGoogleMobileAdsModule could not be found" errors in Expo Go
  if (__DEV__ || Platform.OS === 'web') {
    console.log('⚠️ AdBanner: Ads disabled in development/web');
    return null;
  }

  // Production logic would go here
  // Conditionally require 'react-native-google-mobile-ads' and render <BannerAd />
  // For now, return null as a placeholder
  console.log('⚠️ AdBanner: Production ad rendering not yet implemented');
  return null;
}
