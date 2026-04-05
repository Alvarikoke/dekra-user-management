import { ErrorHandler, Inject, Injectable } from '@angular/core';
import { PopupService } from '../services/popup';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  constructor(@Inject(PopupService) private popupService: PopupService) {}

  handleError(error: any): void {
    console.error('Global Error Caught:', error);
    this.popupService.show({
      title: 'Unexpected error',
      message: 'An unexpected error occurred. Please try again later.',
      actionLabel: 'Dismiss'
    });
  }
}