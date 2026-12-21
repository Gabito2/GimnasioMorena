import {
  Component,
  NgZone,
  OnDestroy,
  OnInit,
  afterNextRender,
  effect,
  inject,
} from '@angular/core';
import { Router } from '@angular/router';
import { IonApp, IonIcon, IonRouterOutlet, Platform, ToastController } from '@ionic/angular';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';
import { addIcons } from 'ionicons';
import { cloudDoneOutline, cloudOfflineOutline } from 'ionicons/icons';
import { NetworkService } from './services/network.service';

const HOME_URL = '/tabs/tab1';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [IonApp, IonIcon, IonRouterOutlet],
})
export class AppComponent implements OnInit, OnDestroy {
  private platform = inject(Platform);
  private router = inject(Router);
  private zone = inject(NgZone);
  private toastCtrl = inject(ToastController);

  /** Conectividad: sólo se usa para mostrar el banner de "sin conexión". */
  readonly red = inject(NetworkService);

  private backButtonSub?: { unsubscribe(): void };
  private primeraLecturaRed = true;

  constructor() {
    addIcons({ cloudDoneOutline, cloudOfflineOutline });

    // El splash se retira cuando Angular ya renderizó: sin pantalla blanca intermedia.
    afterNextRender(() => void this.ocultarSplash());

    // Aviso discreto cuando vuelve la conexión (la pérdida la muestra el banner).
    effect(() => {
      const enLinea = this.red.enLinea();
      if (this.primeraLecturaRed) {
        this.primeraLecturaRed = false;
        return;
      }
      if (enLinea) void this.avisarConexion();
    });
  }

  ngOnInit(): void {
    void this.configurarStatusBar();

    // Interceptar el botón "atrás" de Android:
    // - Si no está en el menú (Inicio), vuelve al menú.
    // - Si ya está en el menú, cierra la app.
    this.backButtonSub = this.platform.backButton.subscribeWithPriority(
      10,
      (processNextHandler) => {
        this.zone.run(() => {
          const url = this.router.url.split('?')[0].split('#')[0];

          if (url === HOME_URL) {
            // Ya está en el menú -> salir de la app
            void CapacitorApp.exitApp();
          } else {
            // Volver al menú (Inicio)
            void this.router.navigate([HOME_URL], {
              replaceUrl: true,
              queryParamsHandling: 'merge',
            });
          }
        });
      }
    );
  }

  ngOnDestroy(): void {
    this.backButtonSub?.unsubscribe();
  }

  /** Status bar opaca del mismo color que el fondo, con iconos claros. */
  private async configurarStatusBar(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await StatusBar.setOverlaysWebView({ overlay: false });
      await StatusBar.setStyle({ style: Style.Dark });
      if (Capacitor.getPlatform() === 'android') {
        await StatusBar.setBackgroundColor({ color: '#08080a' });
      }
    } catch {
      /* no-op en web */
    }
  }

  /** Retira el splash nativo recién cuando hay un frame de Angular pintado. */
  private async ocultarSplash(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await this.platform.ready();
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      await SplashScreen.hide({ fadeOutDuration: 180 });
    } catch {
      /* no-op si el plugin no está disponible */
    }
  }

  private async avisarConexion(): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: 'Conexión restablecida',
      duration: 1600,
      color: 'medium',
      position: 'top',
      icon: 'cloud-done-outline',
    });
    await toast.present();
  }
}
