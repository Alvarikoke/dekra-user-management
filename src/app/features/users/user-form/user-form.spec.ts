import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { UserService } from '../../../core/services/user';

import { UserFormComponent } from './user-form';

describe('UserFormComponent', () => {
  let component: UserFormComponent;
  let fixture: ComponentFixture<UserFormComponent>;
  let router: jasmine.SpyObj<Router>;
  let userService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);
    userService = jasmine.createSpyObj<UserService>('UserService', ['getUserById', 'createUser', 'updateUser']);
    userService.createUser.and.returnValue(of({} as any));
    userService.updateUser.and.returnValue(of({} as any));

    await TestBed.configureTestingModule({
      imports: [UserFormComponent],
      providers: [
        { provide: Router, useValue: router },
        { provide: UserService, useValue: userService },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => null
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate name, surnames and email maximum lengths', () => {
    component.dynamicForm.patchValue({
      username: 'user',
      name: 'A'.repeat(21),
      surnames: 'B'.repeat(41),
      email: `${'c'.repeat(45)}@mail.com`,
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('name')?.hasError('maxlength')).toBeTrue();
    expect(component.dynamicForm.get('surnames')?.hasError('maxlength')).toBeTrue();
    expect(component.dynamicForm.get('email')?.hasError('maxlength')).toBeTrue();
    expect(userService.createUser).not.toHaveBeenCalled();
  });

  it('should validate the username maximum length', () => {
    component.dynamicForm.patchValue({
      username: 'a'.repeat(21),
      name: 'Alice',
      surnames: 'Smith',
      email: 'alice@example.com',
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('username')?.hasError('maxlength')).toBeTrue();
    expect(component.getErrorMessage(component.formConfig[0])).toBe('Username cannot exceed 20 characters.');
    expect(userService.createUser).not.toHaveBeenCalled();
  });

  it('should reject usernames with spaces or unsupported symbols', () => {
    component.dynamicForm.patchValue({
      username: 'alice smith!',
      name: 'Alice',
      surnames: 'Smith',
      email: 'alice@example.com',
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('username')?.hasError('pattern')).toBeTrue();
    expect(component.getErrorMessage(component.formConfig[0])).toBe(
      'Username can only contain letters, numbers, dots, hyphens and underscores, without spaces.'
    );
    expect(userService.createUser).not.toHaveBeenCalled();
  });

  it('should accept usernames with dots, hyphens and underscores', () => {
    component.dynamicForm.patchValue({
      username: 'alice.smith_test-1',
      name: 'Alice',
      surnames: 'Smith',
      email: 'alice@example.com',
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('username')?.valid).toBeTrue();
    expect(userService.createUser).toHaveBeenCalledWith(component.dynamicForm.value);
  });

  it('should validate the password rules on submit', () => {
    component.dynamicForm.patchValue({
      username: 'user',
      name: 'Alice',
      surnames: 'Smith',
      email: 'alice@example.com',
      password: 'password',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('password')?.hasError('pattern')).toBeTrue();
    expect(component.getErrorMessage(component.formConfig[4])).toBe(
      'Password must have at least 8 characters, one capital letter, one number and one symbol.'
    );
  });

  it('should reject emails without a domain suffix', () => {
    component.dynamicForm.patchValue({
      username: 'user',
      name: 'Alice',
      surnames: 'Smith',
      email: 'a@a',
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('email')?.hasError('pattern')).toBeTrue();
    expect(component.getErrorMessage(component.formConfig[3])).toBe(
      'Email must be a valid email address with at least the format example@example.com.'
    );
    expect(userService.createUser).not.toHaveBeenCalled();
  });

  it('should accept emails with the minimum valid format', () => {
    component.dynamicForm.patchValue({
      username: 'user',
      name: 'Alice',
      surnames: 'Smith',
      email: 'a@a.a',
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(component.dynamicForm.get('email')?.valid).toBeTrue();
    expect(userService.createUser).toHaveBeenCalledWith(component.dynamicForm.value);
  });

  it('should create the user when the form is valid', () => {
    component.dynamicForm.patchValue({
      username: 'user',
      name: 'Alice',
      surnames: 'Smith',
      email: 'alice@example.com',
      password: 'Valid123!',
      age: 25,
      active: true
    });

    component.onSubmit();

    expect(userService.createUser).toHaveBeenCalledWith(component.dynamicForm.value);
    expect(router.navigate).toHaveBeenCalledWith(['/users']);
  });
});
