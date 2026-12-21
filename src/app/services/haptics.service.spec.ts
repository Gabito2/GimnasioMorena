import { TestBed } from '@angular/core/testing';
import { HapticsService } from './haptics.service';

describe('HapticsService', () => {
  let service: HapticsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HapticsService);
  });

  it('en web todas las vibraciones son no-ops silenciosos', async () => {
    await expect(service.toque()).resolves.toBeUndefined();
    await expect(service.confirmar()).resolves.toBeUndefined();
    await expect(service.exito()).resolves.toBeUndefined();
    await expect(service.advertencia()).resolves.toBeUndefined();
    await expect(service.error()).resolves.toBeUndefined();
  });
});
