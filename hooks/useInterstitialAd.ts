
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

// Conditionally import Google Mobile Ads only on native platforms
let InterstitialAd: any = null;
let AdEventType: any = null;
let TestIds: any = null;

// Only attempt to import on native platforms (not web)
if (Platform.OS !== 'web') {
  try {
    const googleMobileAds = require('react-native-google-mobile-ads');
    InterstitialAd = googleMobileAds.InterstitialAd;
    AdEventType = googleMobileAds.AdEventType;
    TestIds = googleMobileAds.TestIds;
  } catch (error) {
    console.warn('react-native-google-mobile-ads module not found. Interstitial ads will be disabled.', error);
    // Module not available - ads will be disabled
    InterstitialAd = null;
    AdEventType = null;
    TestIds = null;
  }
}

const adUnitId = __DEV__ && TestIds
  ? TestIds.INTERSTITIAL
  : Platform.select({
      ios: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
      android: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
    }) || (TestIds ? TestIds.INTERSTITIAL : '');

export function useInterstitialAd() {
  const [interstitial, setInterstitial] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // If module is not available or on web, don't initialize ads
    if (Platform.OS === 'web' || !InterstitialAd || !AdEventType) {
      console.log('Interstitial ads disabled: Platform is web or Google Mobile Ads module is unavailable');
      return;
    }

    try {
      const ad = InterstitialAd.createForAdRequest(adUnitId, {
        requestNonPersonalizedAdsOnly: true,
      });

      const loadedListener = ad.addAdEventListener(AdEventType.LOADED, () => {
        console.log('Interstitial ad loaded');
        setIsLoaded(true);
      });

      const closedListener = ad.addAdEventListener(AdEventType.CLOSED, () => {
        console.log('Interstitial ad closed');
        setIsLoaded(false);
        // Load a new ad for next time
        ad.load();
      });

      const errorListener = ad.addAdEventListener(AdEventType.ERROR, (error: any) => {
        console.error('Interstitial ad error:', error);
        setIsLoaded(false);
      });

      // Load the ad
      ad.load();
      setInterstitial(ad);

      return () => {
        loadedListener();
        closedListener();
        errorListener();
      };
    } catch (error) {
      console.error('Error initializing interstitial ad:', error);
      return;
    }
  }, []);

  const showAd = async () => {
    // If module is not available, just return without showing ad
    if (Platform.OS === 'web' || !InterstitialAd) {
      console.log('Interstitial ads not available on this platform');
      return;
    }

    if (isLoaded && interstitial) {
      try {
        console.log('Showing interstitial ad');
        await interstitial.show();
      } catch (error) {
        console.error('Error showing interstitial ad:', error);
      }
    } else {
      console.log('Interstitial ad not loaded yet');
    }
  };

  return { showAd, isLoaded };
}
