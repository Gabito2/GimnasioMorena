import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.gymmorena',
  appName: 'Gimnasio Morena',
  webDir: 'www',
  // Mismo color que el splash y el fondo de la app: nunca aparece un flash blanco.
  backgroundColor: '#08080a',
  plugins: {
    SplashScreen: {
      // Con 0 el plugin no toma control del splash; usamos un valor no-cero
      // como centinela y lo retiramos a mano cuando Angular ya pintó.
      launchShowDuration: 3000,
      launchAutoHide: false,
      launchFadeOutDuration: 180,
      backgroundColor: '#08080a',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
      useDialog: false,
    },
    Keyboard: {
      // 'ionic' acompaña el resize del WebView sin saltos bruscos (iOS).
      resize: 'ionic',
      // Teclado oscuro, acorde al tema de la app.
      style: 'dark',
    },
    StatusBar: {
      // La barra no pisa el contenido: el header arranca debajo de ella.
      overlaysWebView: false,
      // Texto/iconos claros sobre fondo oscuro.
      style: 'DARK',
      backgroundColor: '#08080a',
    },
  },
};

export default config;
