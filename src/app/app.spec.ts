import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app';
import { AuthService } from './core/services/auth';
import { LoadingService } from './core/services/loading';

describe('App', () => {
  let authService: jasmine.SpyObj<AuthService>;
  let loadingService: LoadingService;

  beforeEach(async () => {
    authService = jasmine.createSpyObj<AuthService>('AuthService', ['getWelcomeName', 'isAuthenticated', 'logout']);
    authService.getWelcomeName.and.returnValue(null);
    authService.isAuthenticated.and.returnValue(false);

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        provideZonelessChangeDetection(),
        {
          provide: AuthService,
          useValue: authService
        }
      ]
    }).compileComponents();

    loadingService = TestBed.inject(LoadingService);
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the default welcome subtitle', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-brand__subtitle')?.textContent?.trim()).toBe('Welcome, user');
    expect(compiled.querySelector('.app-shell__header-actions')).toBeNull();
    expect(compiled.querySelector('.app-loading-state--blocking')).toBeNull();
  });

  it('should render the active user name and logout action', () => {
    authService.getWelcomeName.and.returnValue('Jose Maria');
    authService.isAuthenticated.and.returnValue(true);

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-brand__subtitle')?.textContent?.trim()).toBe('Welcome back, Jose Maria');
    expect(compiled.querySelector('.app-shell__header-actions')).not.toBeNull();
  });

  it('should render the loading overlay subtitle when a request is active', () => {
    const requestId = loadingService.start({
      key: 'global',
      subtitle: 'Loading users',
      mode: 'blocking'
    });

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-loading-state__subtitle')?.textContent?.trim()).toBe('Loading users');

    loadingService.stop(requestId);
  });
});
