
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { usePro } from '@/contexts/ProContext';

// Conditionally import BannerAd only on native platforms
let BannerAd: any = null;
let BannerAdSize: any = null;
let TestIds: any = null;

// Only attempt to import on native platforms (not web)
if (Platform.OS !== 'web') {
  try {
    const googleMobileAds = require('react-native-google-mobile-ads');
    BannerAd = googleMobileAds.BannerAd;
    BannerAdSize = googleMobileAds.BannerAdSize;
    TestIds = googleMobileAds.TestIds;
  } catch (error) {
    console.warn('react-native-google-mobile-ads module not found. Ads will be disabled.', error);
    // Module not available - ads will be disabled
    BannerAd = null;
    BannerAdSize = null;
    TestIds = null;
  }
}

const adUnitId = __DEV__ && TestIds
  ? TestIds.ADAPTIVE_BANNER 
  : Platform.select({
      ios: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
      android: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
    }) || (TestIds ? TestIds.ADAPTIVE_BANNER : '');

export default function AdBanner() {
  const { isProUser } = usePro();
  const [isAdLoaded, setIsAdLoaded] = useState(false);

  // Don't show ads for pro users
  if (isProUser) {
    return null;
  }

  // Don't show ads on web or if the module is unavailable
  if (Platform.OS === 'web' || !BannerAd || !BannerAdSize) {
    console.log('Ads disabled: Platform is web or Google Mobile Ads module is unavailable');
    return null;
  }

  return (
    <View style={styles.container}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{
          requestNonPersonalizedAdsOnly: true,
        }}
        onAdLoaded={() => {
          console.log('Banner ad loaded');
          setIsAdLoaded(true);
        }}
        onAdFailedToLoad={(error: any) => {
          console.error('Banner ad failed to load:', error);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
});
