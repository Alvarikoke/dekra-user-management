import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiDataCardComponent } from './ui-data-card';

describe('UiDataCardComponent', () => {
  let component: UiDataCardComponent;
  let fixture: ComponentFixture<UiDataCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiDataCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UiDataCardComponent);
    component = fixture.componentInstance;
    component.title = 'Test User';
    component.rows = [{ label: 'Email', value: 'test@example.com' }];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});