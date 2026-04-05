import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PopupService } from '../../../core/services/popup';
import { UiPopupComponent } from './ui-popup';

describe('UiPopupComponent', () => {
  let component: UiPopupComponent;
  let fixture: ComponentFixture<UiPopupComponent>;
  let popupService: PopupService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiPopupComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UiPopupComponent);
    component = fixture.componentInstance;
    popupService = TestBed.inject(PopupService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render popup content when opened', () => {
    popupService.show({
      title: 'Action not allowed',
      message: 'The current user cannot be deleted.'
    });
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.app-popup__panel h2')?.textContent?.trim()).toBe('Action not allowed');
    expect(element.querySelector('.app-popup__panel p')?.textContent?.trim()).toBe('The current user cannot be deleted.');
  });
});