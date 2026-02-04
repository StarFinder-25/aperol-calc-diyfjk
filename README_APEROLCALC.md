
# AperolCalc - Drink Calculator App

A simple and elegant drink calculator app for iOS and Android, built with React Native and Expo.

## Features

### Free Version
- Calculate ingredients for Aperol Spritz and Gin & Tonic
- Adjustable number of people (1-50)
- Adjustable drinks per person (1-10)
- Automatic bottle calculations
- Share shopping list
- Settings for rounding bottles

### Pro Version (In-App Purchase)
- All free features
- 5 additional premium drinks:
  - Hugo Spritz
  - Mojito
  - Vodka Soda
  - Whiskey Sour
  - Espresso Martini
- No advertisements
- One-time purchase

## Tech Stack

- **Framework**: React Native with Expo SDK 54
- **Language**: TypeScript
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Monetization**: 
  - AdMob (banner and interstitial ads)
  - In-App Purchases (react-native-iap)

## Project Structure

```
aperolcalc/
├── app/                          # Expo Router screens
│   ├── (tabs)/                   # Tab navigation
│   │   ├── (home)/              # Home screen (calculator)
│   │   │   ├── index.tsx
│   │   │   └── index.ios.tsx
│   │   ├── profile.tsx          # Settings screen
│   │   ├── profile.ios.tsx
│   │   └── _layout.tsx          # Tab layout
│   ├── results.tsx              # Results screen
│   └── _layout.tsx              # Root layout
├── src/
│   ├── components/              # Reusable components
│   │   ├── DrinkPicker.tsx
│   │   ├── ProModal.tsx
│   │   └── Stepper.tsx
│   └── lib/                     # Business logic
│       ├── calculations.ts      # Calculation functions
│       └── drinkRecipes.ts      # Drink data
├── components/                   # Shared components
│   ├── AdBanner.tsx             # Banner ad component
│   ├── FloatingTabBar.tsx       # Custom tab bar
│   └── IconSymbol.tsx           # Icon component
├── contexts/                     # React contexts
│   ├── ProContext.tsx           # Pro purchase state
│   ├── SettingsContext.tsx      # App settings
│   └── AdContext.tsx            # Ad display logic
├── hooks/                        # Custom hooks
│   └── useInterstitialAd.ts     # Interstitial ad hook
├── styles/                       # Styling
│   └── commonStyles.ts          # Shared styles and colors
└── assets/                       # Static assets
    └── images/                   # App icons and images
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Run on iOS:
```bash
npm run ios
```

4. Run on Android:
```bash
npm run android
```

## Configuration

### AdMob Setup

1. Create an AdMob account at https://admob.google.com
2. Create an app in AdMob console
3. Create ad units:
   - Banner ad unit
   - Interstitial ad unit
4. Update Ad Unit IDs in:
   - `components/AdBanner.tsx`
   - `hooks/useInterstitialAd.ts`
5. Update AdMob App IDs in `app.json`

### In-App Purchase Setup

#### iOS (App Store Connect)
1. Create an In-App Purchase product
2. Product ID: `aperolcalc_pro_lifetime`
3. Type: Non-Consumable
4. Price: $2.99 (or equivalent)
5. Add localized descriptions

#### Android (Google Play Console)
1. Create an In-App Product
2. Product ID: `aperolcalc_pro_lifetime`
3. Type: Managed Product
4. Price: $2.99 (or equivalent)
5. Add descriptions

### Backend Integration (Required for Production)

Create an endpoint to verify IAP receipts:

```typescript
POST /api/iap/verify
Body: {
  receipt: string,
  productId: string
}
Response: {
  isValid: boolean,
  expiryDate?: string
}
```

Update the TODO comments in `contexts/ProContext.tsx` with your backend URL.

## Environment Variables

Create a `.env` file (not included in repo):

```
ADMOB_IOS_APP_ID=ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY
ADMOB_ANDROID_APP_ID=ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY
ADMOB_IOS_BANNER_ID=ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
ADMOB_ANDROID_BANNER_ID=ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
ADMOB_IOS_INTERSTITIAL_ID=ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
ADMOB_ANDROID_INTERSTITIAL_ID=ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY
BACKEND_URL=https://your-backend.com
```

## Testing

### Test AdMob Ads
The app uses test Ad Unit IDs in development mode (`__DEV__`). Real ads will only show in production builds.

### Test In-App Purchases
- iOS: Use sandbox test accounts
- Android: Use test accounts in Google Play Console

## Building for Production

### iOS
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

## Color Palette

- Primary Orange: `#FF6B35` (Aperol orange)
- Secondary Orange: `#FF8C42`
- Accent Coral: `#FFA07A`
- Background: `#FFF8F3` (warm off-white)
- Card Background: `#FFFFFF`
- Text: `#2C2C2C`
- Text Secondary: `#666666`

## Key Features Implementation

### Rounding Toggle
- Located in Settings screen
- Persists across app restarts
- Default: ON (rounds up to whole bottles)
- When OFF: Shows exact bottle count (e.g., 2.3 bottles)

### Ad Display Logic
- Banner ads: Bottom of Home and Results screens
- Interstitial ads: Every 2 calculations
- All ads hidden for Pro users

### Pro Purchase Flow
1. User taps locked PRO drink → sees ProModal
2. User navigates to Settings → taps "Kjøp Pro"
3. IAP flow initiated
4. On success: Pro status saved locally
5. Backend verifies receipt (TODO)
6. All PRO drinks unlocked, ads removed

## Troubleshooting

### Ads not showing
- Check that you're using real Ad Unit IDs (not test IDs)
- Verify AdMob account is active
- Check app.json has correct AdMob App IDs
- Ads may take time to load on first request

### IAP not working
- Verify product IDs match in code and store consoles
- Check that products are approved and active
- Test with sandbox/test accounts first
- Ensure app bundle ID matches store configuration

### Rounding not working
- Check that Settings context is properly wrapped in _layout.tsx
- Verify AsyncStorage permissions
- Check console logs for setting save/load

## License

Proprietary - All rights reserved

## Support

For issues or questions, contact: [your-email@example.com]
