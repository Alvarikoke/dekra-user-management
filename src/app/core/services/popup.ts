import { Injectable, signal } from '@angular/core';
import { PopupOptions } from '../models/popup';

@Injectable({
  providedIn: 'root'
})
export class PopupService {
  readonly popup = signal<PopupOptions | null>(null);

  show(options: PopupOptions): void {
    const hasCustomActions = (options.actions?.length ?? 0) > 0;

    this.popup.set({
      ...options,
      dismissLabel:
        options.dismissLabel ?? options.actionLabel ?? (hasCustomActions ? null : 'Close')
    });
  }

  close(): void {
    this.popup.set(null);
  }
}