import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { User } from '../models/user';
import { MockUser } from '../../../mocks/data/users';
import { createLoadingContext } from '../http/loading-request';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = '/api/users';

  constructor(private http: HttpClient) { }

  private mapUser(user: MockUser): User {
    return {
      ...user,
      lastLogging: user.lastLogging ? new Date(user.lastLogging) : null,
      creationDate: new Date(user.creationDate)
    };
  }

  getUsers(): Observable<User[]> {
    return this.http.get<MockUser[]>(this.apiUrl, {
      context: createLoadingContext({
        key: 'users-list',
        subtitle: 'Loading users',
        mode: 'inline'
      })
    }).pipe(
      map((users) => users.map((user) => this.mapUser(user)))
    );
  }

  getUserById(id: string): Observable<User> {
    return this.http.get<MockUser>(`${this.apiUrl}/${id}`, {
      context: createLoadingContext({ subtitle: "Getting user's info" })
    }).pipe(
      map((user) => this.mapUser(user))
    );
  }

  createUser(user: User): Observable<User> {
    return this.http.post<MockUser>(this.apiUrl, user, {
      context: createLoadingContext({ subtitle: 'Creating user' })
    }).pipe(
      map((createdUser) => this.mapUser(createdUser))
    );
  }

  updateUser(id: string, user: User): Observable<User> {
    return this.http.put<MockUser>(`${this.apiUrl}/${id}`, user, {
      context: createLoadingContext({ subtitle: 'Updating user' })
    }).pipe(
      map((updatedUser) => this.mapUser(updatedUser))
    );
  }

  deleteUser(id: string): Observable<boolean> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      context: createLoadingContext({ subtitle: 'Deleting user' })
    }).pipe(
      map(() => true)
    );
  }
}