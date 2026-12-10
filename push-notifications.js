import { PushNotifications } from '@capacitor/push-notifications';
import { Capacitor } from '@capacitor/core';

let listenersReady = false;

async function saveDeviceToken(token) {
  const client = window.mastiSupabase;
  if (!client || !token) return;
  const { data: { user }, error: userError } = await client.auth.getUser();
  if (userError || !user) return;
  const { error } = await client.from('device_push_tokens').upsert({
    user_id: user.id,
    token,
    platform: Capacitor.getPlatform(),
    enabled: true,
    last_seen_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }, { onConflict: 'token' });
  if (error) console.warn('Could not save push token:', error.message);
}

async function prepareListeners() {
  if (listenersReady) return;
  listenersReady = true;
  await PushNotifications.addListener('registration', ({ value }) => {
    saveDeviceToken(value).catch(error => console.warn('Push token save failed:', error));
  });
  await PushNotifications.addListener('registrationError', error => {
    console.warn('Push registration failed:', error);
  });
  await PushNotifications.addListener('pushNotificationReceived', notification => {
    window.dispatchEvent(new CustomEvent('masti-push-received', { detail: notification }));
  });
  await PushNotifications.addListener('pushNotificationActionPerformed', action => {
    window.dispatchEvent(new CustomEvent('masti-push-opened', { detail: action }));
  });
}

window.enableMastiPushNotifications = async function () {
  if (!Capacitor.isNativePlatform()) {
    throw new Error('Home-screen push notifications are available in the Android app.');
  }
  const client = window.mastiSupabase;
  if (!client) throw new Error('Please sign in before enabling notifications.');
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) throw new Error('Please sign in before enabling notifications.');
  await prepareListeners();
  let permission = await PushNotifications.checkPermissions();
  if (permission.receive !== 'granted') permission = await PushNotifications.requestPermissions();
  if (permission.receive !== 'granted') throw new Error('Notification permission was not granted. Enable it in Android Settings.');
  await PushNotifications.register();
  return 'Notification permission enabled. Registering this device…';
};
