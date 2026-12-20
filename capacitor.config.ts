import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.vhs.katalog',
  appName: 'VHS Katalog',
  webDir: 'dist',
  android: {
    backgroundColor: '#14171F',
    allowMixedContent: false,
  },
  ios: {
    backgroundColor: '#14171F',
    contentInset: 'never',
    allowsLinkPreview: false,
  },
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK',
      backgroundColor: '#14171F',
    },
  },
};

export default config;
