import { formatDate } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../../../core/services/auth';
import { LoadingService } from '../../../core/services/loading';
import { UserService } from '../../../core/services/user';
import { PopupService } from '../../../core/services/popup';
import { UserListComponent } from './user-list';
import { User } from '../../../core/models/user';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: jasmine.SpyObj<UserService>;
  let authService: jasmine.SpyObj<AuthService>;
  let popupService: jasmine.SpyObj<PopupService>;
  let loadingService: LoadingService;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    userService = jasmine.createSpyObj<UserService>('UserService', ['getUsers', 'deleteUser']);
    authService = jasmine.createSpyObj<AuthService>('AuthService', ['getCurrentUser']);
    popupService = jasmine.createSpyObj<PopupService>('PopupService', ['show']);
    router = jasmine.createSpyObj<Router>('Router', ['navigate']);

    userService.getUsers.and.returnValue(of([]));
    userService.deleteUser.and.returnValue(of(true));
    authService.getCurrentUser.and.returnValue(null);

    await TestBed.configureTestingModule({
      imports: [UserListComponent],
      providers: [
        {
          provide: UserService,
          useValue: userService
        },
        {
          provide: AuthService,
          useValue: authService
        },
        {
          provide: PopupService,
          useValue: popupService
        },
        {
          provide: Router,
          useValue: router
        }
      ]
    }).compileComponents();

    loadingService = TestBed.inject(LoadingService);

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should prevent deleting the currently logged user', () => {
    authService.getCurrentUser.and.returnValue({ id: '1' } as any);

    component.deleteUser('1');

    expect(userService.deleteUser).not.toHaveBeenCalled();
    expect(popupService.show).toHaveBeenCalledWith({
      title: 'User cannot be deleted',
      message: 'You cannot delete the user that is currently logged in.',
      actionLabel: 'Understood'
    });
  });

  it('should delete other users normally', () => {
    authService.getCurrentUser.and.returnValue({ id: '1' } as any);

    component.deleteUser('2');

    expect(userService.deleteUser).toHaveBeenCalledWith('2');
  });

  it('should open the user detail popup with edit and delete actions', () => {
    const lastLogging = new Date('2026-04-01T10:45:00Z');
    const creationDate = new Date('2025-12-15T08:30:00Z');
    const user: User = {
      id: '1',
      username: 'admin',
      name: 'Alice',
      surnames: 'Johnson',
      email: 'alice@example.com',
      age: 28,
      active: true,
      lastLogging,
      creationDate
    };

    component.openUserDetails(user);

    const popup = popupService.show.calls.mostRecent().args[0];

    expect(popup).toEqual(jasmine.objectContaining({
      eyebrow: 'admin',
      title: 'Alice Johnson',
      statusLabel: 'Active',
      statusInactive: false,
      dismissLabel: 'Close',
      rows: [
        { label: 'Email', value: 'alice@example.com' },
        { label: 'Age', value: '28' },
        { label: 'Last login', value: formatDate(lastLogging, 'MMM d, y, h:mm a', 'en-US') },
        { label: 'Creation date', value: formatDate(creationDate, 'MMM d, y', 'en-US') }
      ]
    }));
    expect(popup.actions?.[0]).toEqual(jasmine.objectContaining({
      label: 'Delete',
      color: 'warn',
      onClick: jasmine.any(Function)
    }));
    expect(popup.actions?.[1]).toEqual(jasmine.objectContaining({
      label: 'Edit',
      color: 'accent',
      onClick: jasmine.any(Function)
    }));

    popup.actions?.[1].onClick?.();
    expect(router.navigate).toHaveBeenCalledWith(['/users/edit', '1']);

    popup.actions?.[0].onClick?.();
    expect(userService.deleteUser).toHaveBeenCalledWith('1');
  });

  it('should render the inline loading state for the users list', () => {
    const requestId = loadingService.start({
      key: 'users-list',
      subtitle: 'Loading users',
      mode: 'inline'
    });

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-loading-state--inline')).not.toBeNull();
    expect(compiled.querySelector('.app-loading-state__subtitle')?.textContent?.trim()).toBe('Loading users');

    loadingService.stop(requestId);
  });

  it('should filter users by username, name, surnames and email', () => {
    const users: User[] = [
      {
        id: '1',
        username: 'admin',
        name: 'Alice',
        surnames: 'Johnson',
        email: 'alice@example.com',
        age: 28,
        active: true,
        lastLogging: null,
        creationDate: new Date()
      },
      {
        id: '2',
        username: 'bravo',
        name: 'Brian',
        surnames: 'Smith',
        email: 'brian@example.com',
        age: 31,
        active: true,
        lastLogging: null,
        creationDate: new Date()
      }
    ];

    userService.getUsers.and.returnValue(of(users));

    component.loadUsers();
    component.onSearch('smith');

    expect(component.users.length).toBe(1);
    expect(component.users[0].username).toBe('bravo');

    component.onSearch('alice@example.com');

    expect(component.users.length).toBe(1);
    expect(component.users[0].username).toBe('admin');
  });

  it('should show the empty state when there are no users', () => {
    userService.getUsers.and.returnValue(of([]));

    component.loadUsers();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-user-list__empty-state h1')?.textContent?.trim()).toBe('No users found');
  });

  it('should show the search empty state when no users match the term', () => {
    const users: User[] = [
      {
        id: '1',
        username: 'admin',
        name: 'Alice',
        surnames: 'Johnson',
        email: 'alice@example.com',
        age: 28,
        active: true,
        lastLogging: null,
        creationDate: new Date()
      }
    ];

    userService.getUsers.and.returnValue(of(users));

    component.loadUsers();
    component.onSearch('missing');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.app-user-list__empty-state h1')?.textContent?.trim()).toBe('No users match the searched term');
  });
});
