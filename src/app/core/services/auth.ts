import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, Observable, of } from 'rxjs';
import { User } from '../models/user';
import { MockUser } from '../../../mocks/data/users';
import { createLoadingContext } from '../http/loading-request';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;
  private readonly loginUrl = '/api/auth/login';

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  private mapUser(user: MockUser): User {
    return {
      ...user,
      lastLogging: user.lastLogging ? new Date(user.lastLogging) : null,
      creationDate: new Date(user.creationDate)
    };
  }

  login(username: string, password: string): Observable<boolean> {
    return this.http.post<MockUser>(this.loginUrl, { username, password }, {
      context: createLoadingContext({ subtitle: 'Signing in' })
    }).pipe(
      map((user) => {
        this.currentUser = this.mapUser(user);
        return true;
      }),
      catchError(() => {
        this.currentUser = null;
        return of(false);
      })
    );
  }

  logout(): void {
    this.currentUser = null;
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  getWelcomeName(): string | null {
    return this.currentUser?.name.trim() ?? null;
  }
}