import { CommonModule } from '@angular/common';
import { Component, HostListener, Inject } from '@angular/core';
import { PopupAction } from '../../../core/models/popup';
import { PopupService } from '../../../core/services/popup';
import { UiButtonComponent } from '../ui-button/ui-button';

@Component({
    selector: 'app-ui-popup',
    standalone: true,
    imports: [CommonModule, UiButtonComponent],
    templateUrl: './ui-popup.html',
    styleUrls: ['./ui-popup.scss']
})
export class UiPopupComponent {

    constructor(
        @Inject(PopupService) public popupService: PopupService
    ) { }

    @HostListener('document:keydown.escape')
    
    onEscape(): void {
        if (this.popupService.popup()) {
            this.close();
        }
    }

    runAction(action: PopupAction): void {
        if (action.closeOnClick !== false) {
            this.close();
        }

        action.onClick?.();
    }

    close(): void {
        this.popupService.close();
    }
}