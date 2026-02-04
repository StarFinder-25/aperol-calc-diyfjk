
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as IAP from 'react-native-iap';

interface ProContextType {
  isProUser: boolean;
  purchasePro: () => Promise<void>;
  restorePurchases: () => Promise<void>;
  isPurchasing: boolean;
}

const ProContext = createContext<ProContextType | undefined>(undefined);

const PRO_PRODUCT_ID = 'aperolcalc_pro_lifetime';
const PRO_STATUS_KEY = '@aperolcalc_pro_status';

export function ProProvider({ children }: { children: ReactNode }) {
  const [isProUser, setIsProUser] = useState(false);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    initializeIAP();
    loadProStatus();
  }, []);

  const initializeIAP = async () => {
    try {
      await IAP.initConnection();
      console.log('IAP connection initialized');
      
      // TODO: Backend Integration - Verify purchase with backend
      // POST /api/iap/verify with { receipt, productId }
      // Returns { isValid: boolean, expiryDate?: string }
    } catch (error) {
      console.error('Error initializing IAP:', error);
    }
  };

  const loadProStatus = async () => {
    try {
      const proStatus = await AsyncStorage.getItem(PRO_STATUS_KEY);
      if (proStatus === 'true') {
        setIsProUser(true);
        console.log('Pro status loaded: true');
      }
    } catch (error) {
      console.error('Error loading pro status:', error);
    }
  };

  const purchasePro = async () => {
    setIsPurchasing(true);
    try {
      console.log('User initiated Pro purchase');
      
      // Get available products
      const products = await IAP.getProducts({ skus: [PRO_PRODUCT_ID] });
      console.log('Available products:', products);

      if (products.length === 0) {
        throw new Error('Product not available');
      }

      // Request purchase
      const purchase = await IAP.requestPurchase({ sku: PRO_PRODUCT_ID });
      console.log('Purchase successful:', purchase);

      // TODO: Backend Integration - Verify purchase with backend
      // POST /api/iap/verify with { receipt: purchase.transactionReceipt, productId: PRO_PRODUCT_ID }
      // If backend confirms valid purchase, then:
      
      // Save pro status locally
      await AsyncStorage.setItem(PRO_STATUS_KEY, 'true');
      setIsProUser(true);
      
      // Finish transaction
      await IAP.finishTransaction({ purchase: purchase as any });
      
      console.log('Pro version activated');
    } catch (error: any) {
      console.error('Error purchasing Pro:', error);
      if (error.code !== 'E_USER_CANCELLED') {
        throw error;
      }
    } finally {
      setIsPurchasing(false);
    }
  };

  const restorePurchases = async () => {
    try {
      console.log('User initiated restore purchases');
      const purchases = await IAP.getAvailablePurchases();
      console.log('Available purchases:', purchases);

      const proPurchase = purchases.find(p => p.productId === PRO_PRODUCT_ID);
      
      if (proPurchase) {
        // TODO: Backend Integration - Verify purchase with backend
        // POST /api/iap/verify with { receipt: proPurchase.transactionReceipt, productId: PRO_PRODUCT_ID }
        
        await AsyncStorage.setItem(PRO_STATUS_KEY, 'true');
        setIsProUser(true);
        console.log('Pro version restored');
      }
    } catch (error) {
      console.error('Error restoring purchases:', error);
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
