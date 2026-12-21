import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

/**
 * Micro-vibraciones nativas para dar feedback físico a las acciones.
 *
 * En web (o en un dispositivo sin motor háptico) todos los métodos son
 * no-ops silenciosos: nunca rompen la interacción ni muestran errores.
 */
@Injectable({ providedIn: 'root' })
export class HapticsService {
  private readonly disponible = Capacitor.isNativePlatform();

  /** Toque liviano: abrir una ficha, elegir un chip, cambiar de filtro. */
  async toque(): Promise<void> {
    await this.impacto(ImpactStyle.Light);
  }

  /** Toque medio: confirmar algo que ya estaba elegido (ej. marcar un pago). */
  async confirmar(): Promise<void> {
    await this.impacto(ImpactStyle.Medium);
  }

  /** Vibración de éxito: operación guardada, importación completa. */
  async exito(): Promise<void> {
    await this.notificacion(NotificationType.Success);
  }

  /** Vibración de advertencia: acción destructiva reversible (dar de baja). */
  async advertencia(): Promise<void> {
    await this.notificacion(NotificationType.Warning);
  }

  /** Vibración de error: formulario inválido, archivo rechazado. */
  async error(): Promise<void> {
    await this.notificacion(NotificationType.Error);
  }

  private async impacto(estilo: ImpactStyle): Promise<void> {
    if (!this.disponible) return;
    try {
      await Haptics.impact({ style: estilo });
    } catch {
      /* el dispositivo puede no tener motor háptico */
    }
  }

  private async notificacion(tipo: NotificationType): Promise<void> {
    if (!this.disponible) return;
    try {
      await Haptics.notification({ type: tipo });
    } catch {
      /* el dispositivo puede no tener motor háptico */
    }
  }
}
