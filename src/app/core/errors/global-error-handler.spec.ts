import { PopupService } from '../services/popup';
import { GlobalErrorHandler } from './global-error-handler';

describe('GlobalErrorHandler', () => {
  it('should create an instance', () => {
    const popupService = jasmine.createSpyObj<PopupService>('PopupService', ['show']);

    expect(new GlobalErrorHandler(popupService)).toBeTruthy();
  });

  it('should open the shared popup when handling an error', () => {
    const popupService = jasmine.createSpyObj<PopupService>('PopupService', ['show']);
    const errorHandler = new GlobalErrorHandler(popupService);

    errorHandler.handleError(new Error('boom'));

    expect(popupService.show).toHaveBeenCalledWith({
      title: 'Unexpected error',
      message: 'An unexpected error occurred. Please try again later.',
      actionLabel: 'Dismiss'
    });
  });
});
