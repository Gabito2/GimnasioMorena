import { Injectable, signal } from '@angular/core';
import { Network, type ConnectionStatus } from '@capacitor/network';

/**
 * Estado de conectividad del dispositivo.
 *
 * La app funciona 100% offline (los datos viven en el dispositivo), así que
 * esto es sólo informativo: permite avisar con un banner discreto cuando se
 * pierde la señal, sin bloquear ninguna operación.
 */
@Injectable({ providedIn: 'root' })
export class NetworkService {
  /** Arranca en `true` para no mostrar el banner durante el primer frame. */
  readonly enLinea = signal(true);
  readonly tipo = signal('desconocido');

  private iniciado = false;

  constructor() {
    void this.iniciar();
  }

  private async iniciar(): Promise<void> {
    if (this.iniciado) return;
    this.iniciado = true;

    try {
      this.aplicar(await Network.getStatus());
      await Network.addListener('networkStatusChange', (estado) => this.aplicar(estado));
    } catch {
      // Fallback web: navigator.onLine.
      this.enLinea.set(typeof navigator === 'undefined' ? true : navigator.onLine);
    }
  }

  private aplicar(estado: ConnectionStatus): void {
    this.enLinea.set(estado.connected);
    this.tipo.set(estado.connectionType);
  }
}
