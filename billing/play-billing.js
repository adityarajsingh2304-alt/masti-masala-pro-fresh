import { Capacitor } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';

const isAndroid = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';

async function isSupported() {
  if (!isAndroid()) return false;
  const result = await NativePurchases.isBillingSupported();
  return Boolean(result?.isBillingSupported);
}

async function getProducts(productIdentifiers) {
  if (!isAndroid()) throw new Error('Google Play Billing is available only in the Android app.');
  const result = await NativePurchases.getProducts({
    productIdentifiers,
    productType: PURCHASE_TYPE.INAPP,
  });
  return (result?.products || []).map(product => ({
    ...product,
    productIdentifier: product.productIdentifier || product.identifier,
    priceString: product.priceString || product.localizedPrice || product.displayPrice,
  }));
}

async function purchase(productIdentifier) {
  if (!await isSupported()) throw new Error('Google Play Billing is not available on this device.');
  const transaction = await NativePurchases.purchaseProduct({
    productIdentifier,
    productType: PURCHASE_TYPE.INAPP,
    quantity: 1,
    isConsumable: true,
    autoAcknowledgePurchases: false,
  });
  if (!transaction?.purchaseToken) {
    throw new Error('Google Play did not return a purchase token. No Gems were credited.');
  }
  return {
    ...transaction,
    productIdentifier: transaction.productIdentifier || transaction.productId || productIdentifier,
  };
}

async function getUnconsumedPurchases() {
  if (!isAndroid()) return [];
  const result = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.INAPP });
  const purchases = Array.isArray(result) ? result : (result?.purchases || []);
  return purchases.map(purchase => ({
    ...purchase,
    productIdentifier: purchase.productIdentifier || purchase.productId || purchase.identifier,
  })).filter(purchase => purchase.purchaseToken);
}

async function consume(purchaseToken) {
  if (!isAndroid()) throw new Error('Purchase consumption is Android-only.');
  return NativePurchases.consumePurchase({ purchaseToken });
}

window.MastiPlayBilling = Object.freeze({
  isNativeAndroid: isAndroid,
  isSupported,
  getProducts,
  purchase,
  getUnconsumedPurchases,
  consume,
});
