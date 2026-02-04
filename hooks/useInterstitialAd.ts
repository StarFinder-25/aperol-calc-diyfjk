
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : Platform.select({
      ios: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
      android: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',
    }) || TestIds.INTERSTITIAL;

export function useInterstitialAd() {
  const [interstitial, setInterstitial] = useState<InterstitialAd | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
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

    const errorListener = ad.addAdEventListener(AdEventType.ERROR, (error) => {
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
  }, []);

  const showAd = async () => {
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
