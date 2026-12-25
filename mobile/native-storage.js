import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';

window.WealthScopeNative = {
  isNative: Capacitor.isNativePlatform(),
  platform: Capacitor.getPlatform(),
  get: (key) => Preferences.get({ key }).then((r) => r.value),
  set: (key, value) => Preferences.set({ key, value }).then(() => undefined),
};
