import { Directive } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Keyboard } from '@capacitor/keyboard';

/**
 * Cierra el teclado nativo al empezar a scrollear el contenido.
 *
 * Uso: `<ion-content appCerrarTeclado>`.
 * En web es un no-op: el navegador ya maneja el blur al scrollear.
 */
@Directive({
  selector: 'ion-content[appCerrarTeclado]',
  host: { '(ionScrollStart)': 'cerrar()' },
})
export class CerrarTecladoDirective {
  async cerrar(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await Keyboard.hide();
    } catch {
      /* no hay teclado visible */
    }
  }
}
