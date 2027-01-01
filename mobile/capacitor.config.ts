import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sofbflt.tekhyat',
  appName: 'TEKHYAT N11',
  webDir: '../upstream/Tekhyat/game',
  backgroundColor: '#10181f',
  android: {
    path: 'android',
    allowMixedContent: false
  }
};

export default config;
