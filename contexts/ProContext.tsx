
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// TODO: Production IAP - This is a development stub for Expo Go compatibility
// In production builds, react-native-iap will be conditionally loaded
// and full IAP functionality will be enabled

interface ProContextType {
  isProUser: boolean;
  purchasePro: () => Promise<void>;
  restorePurchases: () => Promise<void>;
  isPurchasing: boolean;
}

const ProContext = createContext<ProContextType | undefined>(undefined);

const PRO_PRODUCT_ID = 'aperolcalc_pro_lifetime';
const PRO_STATUS_KEY = '@aperolcalc_pro_status';

// Conditionally require react-native-iap only on native platforms
// This prevents crashes in Expo Go and web environments
let IAP: any = null;
if (Platform.OS !== 'web') {
  try {
    IAP = require('react-native-iap');
    console.log('✅ react-native-iap module loaded successfully');
  } catch (error) {
    console.warn('⚠️ react-native-iap not available - running in stub mode (Expo Go/Web)', error);
  }
}

export function ProProvider({ children }: { children: ReactNode }) {
  const [isProUser, setIsProUser] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    loadProStatus();
    
    // Only initialize IAP if the module is available
    if (IAP) {
      initializeIAP();
    } else {
      console.log('📱 Running in development mode - IAP features disabled');
    }

    return () => {
      // Cleanup IAP connection on unmount
      if (IAP) {
        IAP.endConnection().catch((err: any) => {
          console.warn('Error ending IAP connection:', err);
        });
      }
    };
  }, []);

  const initializeIAP = async () => {
    if (!IAP) {
      console.warn('IAP module not available - skipping initialization');
      return;
    }

    try {
      await IAP.initConnection();
      console.log('✅ IAP connection initialized');
      
      // TODO: Production IAP - Set up purchase listeners
      // IAP.purchaseUpdatedListener((purchase) => { ... })
      // IAP.purchaseErrorListener((error) => { ... })
      
      // TODO: Backend Integration - Verify purchase with backend
      // POST /api/iap/verify with { receipt, productId }
      // Returns { isValid: boolean, expiryDate?: string }
    } catch (error) {
      console.error('❌ Error initializing IAP:', error);
    }
  };

  const loadProStatus = async () => {
    try {
      const proStatus = await AsyncStorage.getItem(PRO_STATUS_KEY);
      if (proStatus === 'true') {
        setIsProUser(true);
        console.log('✅ Pro status loaded from storage: true');
      } else {
        console.log('📱 Pro status: false (free version)');
      }
    } catch (error) {
      console.error('❌ Error loading pro status:', error);
    }
  };

  const purchasePro = async () => {
    if (!IAP) {
      console.warn('⚠️ IAP module not available - cannot purchase in development mode');
      console.log('💡 To test IAP, build a production app with EAS Build');
      // TODO: Production IAP - Remove this stub and implement real purchase flow
      return;
    }

    setIsPurchasing(true);
    try {
      console.log('🛒 User initiated Pro purchase');
      
      // Get available products
      const products = await IAP.getProducts({ skus: [PRO_PRODUCT_ID] });
      console.log('📦 Available products:', products);

      if (products.length === 0) {
        throw new Error('Product not available');
      }

      // Request purchase
      const purchase = await IAP.requestPurchase({ sku: PRO_PRODUCT_ID });
      console.log('✅ Purchase successful:', purchase);

      // TODO: Backend Integration - Verify purchase with backend
      // POST /api/iap/verify with { receipt: purchase.transactionReceipt, productId: PRO_PRODUCT_ID }
      // If backend confirms valid purchase, then:
      
      // Save pro status locally
      await AsyncStorage.setItem(PRO_STATUS_KEY, 'true');
      setIsProUser(true);
      
      // Finish transaction
      await IAP.finishTransaction({ purchase: purchase as any });
      
      console.log('🎉 Pro version activated');
    } catch (error: any) {
      console.error('❌ Error purchasing Pro:', error);
      if (error.code !== 'E_USER_CANCELLED') {
        throw error;
      }
    } finally {
      setIsPurchasing(false);
    }
  };

  const restorePurchases = async () => {
    if (!IAP) {
      console.warn('⚠️ IAP module not available - cannot restore in development mode');
      console.log('💡 To test IAP restore, build a production app with EAS Build');
      // TODO: Production IAP - Remove this stub and implement real restore flow
      return;
    }

    try {
      console.log('🔄 User initiated restore purchases');
      const purchases = await IAP.getAvailablePurchases();
      console.log('📦 Available purchases:', purchases);

      const proPurchase = purchases.find((p: any) => p.productId === PRO_PRODUCT_ID);
      
      if (proPurchase) {
        // TODO: Backend Integration - Verify purchase with backend
        // POST /api/iap/verify with { receipt: proPurchase.transactionReceipt, productId: PRO_PRODUCT_ID }
        
        await AsyncStorage.setItem(PRO_STATUS_KEY, 'true');
        setIsProUser(true);
        console.log('✅ Pro version restored');
      } else {
        console.log('ℹ️ No previous Pro purchases found');
      }
    } catch (error) {
      console.error('❌ Error restoring purchases:', error);
      throw error;
    }
  };

  return (
    <ProContext.Provider value={{ isProUser, purchasePro, restorePurchases, isPurchasing }}>
      {children}
    </ProContext.Provider>
  );
}

export function usePro() {
  const context = useContext(ProContext);
  if (!context) {
    throw new Error('usePro must be used within ProProvider');
  }
  return context;
}
