import { Capacitor } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';

window.MastiPlayBilling = Object.freeze({
  isNativeAndroid() {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  },
  async isSupported() {
    const result = await NativePurchases.isBillingSupported();
    return !!result.isBillingSupported;
  },
  async getProducts(productIdentifiers) {
    const result = await NativePurchases.getProducts({
      productIdentifiers,
      productType: PURCHASE_TYPE.INAPP,
    });
    return result.products || [];
  },
  async purchase(productIdentifier) {
    return await NativePurchases.purchaseProduct({
      productIdentifier,
      productType: PURCHASE_TYPE.INAPP,
      quantity: 1,
      isConsumable: true,
      autoAcknowledgePurchases: false,
    });
  },
  async getUnconsumedPurchases() {
    const result = await NativePurchases.getPurchases({
      productType: PURCHASE_TYPE.INAPP,
    });
    return result.purchases || [];
  },
  async consume(purchaseToken) {
    return await NativePurchases.consumePurchase({ purchaseToken });
  },
});
