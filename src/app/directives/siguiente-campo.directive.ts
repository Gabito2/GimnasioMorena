import { Directive, ElementRef, inject } from '@angular/core';

type IonInputElement = HTMLElement & { setFocus?: () => Promise<void> };

/**
 * Al presionar Enter en un `ion-input`, pasa el foco al siguiente campo
 * visible del mismo formulario. En el último campo deja pasar el evento
 * para que el formulario se envíe normalmente.
 *
 * Uso: `<ion-input appSiguienteCampo …>`.
 */
@Directive({
  selector: 'ion-input[appSiguienteCampo]',
  host: { '(keydown.enter)': 'irAlSiguiente($event)' },
})
export class SiguienteCampoDirective {
  private readonly host = inject<ElementRef<IonInputElement>>(ElementRef);

  async irAlSiguiente(ev: Event): Promise<void> {
    const campos = this.camposVisibles();
    const indice = campos.indexOf(this.host.nativeElement);
    const siguiente = indice >= 0 ? campos[indice + 1] : undefined;
    if (!siguiente) return;

    ev.preventDefault();
    await siguiente.setFocus?.();
  }

  private camposVisibles(): IonInputElement[] {
    const raiz = this.host.nativeElement.closest('form') ?? document;
    return Array.from(raiz.querySelectorAll<IonInputElement>('ion-input')).filter(
      (el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0,
    );
  }
}
