import { Component, DestroyRef, Inject, OnInit, inject } from '@angular/core';
import { User } from '../../../core/models/user';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { CommonModule, formatDate } from '@angular/common';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button';
import { UserService } from '../../../core/services/user';
import { UiDataCardComponent } from '../../../shared/components/ui-data-card/ui-data-card';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserCardViewModel } from '../../../core/models/card';
import { AuthService } from '../../../core/services/auth';
import { LoadingService } from '../../../core/services/loading';
import { PopupService } from '../../../core/services/popup';
import { PopupAction, PopupMetaRow } from '../../../core/models/popup';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, UiButtonComponent, UiDataCardComponent],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss']
})
export class UserListComponent implements OnInit {
  
  private readonly destroyRef = inject(DestroyRef);
  private readonly usersLoadingKey = 'users-list';

  allUsers: User[] = [];
  users: User[] = [];
  userCards: UserCardViewModel[] = [];
  searchTerm = '';
  displayedColumns: string[] = ['username', 'name', 'email', 'active'];

  constructor(
    private userService: UserService,
    private router: Router,
    private authService: AuthService,
    @Inject(PopupService) private popupService: PopupService,
    readonly loadingService: LoadingService
  ) { }

  get isUsersLoading(): boolean {
    return this.loadingService.isInlineLoading(this.usersLoadingKey);
  }

  get usersLoadingSubtitle(): string {
    return this.loadingService.getInlineSubtitle(this.usersLoadingKey);
  }

  get hasUsers(): boolean {
    return this.allUsers.length > 0;
  }

  get hasFilteredUsers(): boolean {
    return this.users.length > 0;
  }

  get hasSearchTerm(): boolean {
    return this.searchTerm.trim().length > 0;
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => {
        this.allUsers = data;
        this.applyUserFilter();
      });
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyUserFilter();
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.onSearch(target.value);
  }

  private applyUserFilter(): void {
    const normalizedTerm = this.searchTerm.trim().toLowerCase();
    const filteredUsers = normalizedTerm
      ? this.allUsers.filter((user) => this.matchesSearch(user, normalizedTerm))
      : [...this.allUsers];

    this.users = filteredUsers;
    this.userCards = filteredUsers.map((user) => {
      return {
        user,
        fullName: this.getFullName(user),
        rows: [{ label: 'Email', value: user.email }],
      };
    });
  }

  private matchesSearch(user: User, normalizedTerm: string): boolean {
    return [user.username, user.name, user.surnames, user.email]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(normalizedTerm));
  }

  editUser(id: string): void {
    this.router.navigate(['/users/edit', id]);
  }

  openUserDetails(user: User): void {
    const userId = user.id;

    if (!userId) {
      return;
    }

    const actions: PopupAction[] = [
      {
        label: 'Delete',
        color: 'warn',
        onClick: () => this.deleteUser(userId)
      },
      {
        label: 'Edit',
        color: 'accent',
        onClick: () => this.editUser(userId)
      }
    ];

    this.popupService.show({
      eyebrow: user.username,
      title: this.getFullName(user),
      statusLabel: user.active ? 'Active' : 'Inactive',
      statusInactive: !user.active,
      rows: this.buildUserDetailsRows(user),
      dismissLabel: 'Close',
      actions,
    });
  }

  onUserSelectFromKeyboard(event: Event, user: User): void {
    event.preventDefault();
    this.openUserDetails(user);
  }

  deleteUser(id: string): void {
    if (this.authService.getCurrentUser()?.id === id) {
      this.popupService.show({
        title: 'User cannot be deleted',
        message: 'You cannot delete the user that is currently logged in.',
        actionLabel: 'Understood'
      });
      return;
    }

    this.userService.deleteUser(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadUsers());
  }

  createUser(): void {
    this.router.navigate(['/users/create']);
  }

  private buildUserDetailsRows(user: User): PopupMetaRow[] {
    return [
      { label: 'Email', value: user.email },
      { label: 'Age', value: String(user.age) },
      { label: 'Last login', value: this.formatLastLogin(user.lastLogging) },
      { label: 'Creation date', value: formatDate(user.creationDate, 'MMM d, y', 'en-US') }
    ];
  }

  private formatLastLogin(lastLogging: Date | null): string {
    if (!lastLogging) {
      return 'Never';
    }

    return formatDate(lastLogging, 'MMM d, y, h:mm a', 'en-US');
  }

  private getFullName(user: User): string {
    return [user.name, user.surnames].filter(Boolean).join(' ') || user.username;
  }
}