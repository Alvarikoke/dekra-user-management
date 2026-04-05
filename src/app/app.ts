import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth';
import { LoadingService } from './core/services/loading';
import { UiButtonComponent } from './shared/components/ui-button/ui-button';
import { UiPopupComponent } from './shared/components/ui-popup/ui-popup';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, UiButtonComponent, UiPopupComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  title = 'dekra-user-management';
  readonly loadingService: LoadingService = inject(LoadingService);

  constructor(
    @Inject(AuthService) private authService: AuthService
  ) { }

  get welcomeMessage(): string {
    const welcomeName = this.authService.getWelcomeName();
    return welcomeName ? `Welcome back, ${welcomeName}` : 'Welcome, user';
  }

  get showLogout(): boolean {
    return this.authService.isAuthenticated();
  }

  logout(): void {
    this.authService.logout();
  }
}