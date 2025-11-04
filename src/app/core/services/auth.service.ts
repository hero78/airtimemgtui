import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface User {
  id: number;
  username: string;
  roles: { id: number; name: string }[];
}

@Injectable()
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string): Observable<User> {
    return this.http.post<User>('http://localhost:8080/login', { username, password }, { withCredentials: true })
      .pipe(tap(user => this.userSubject.next(user)));
  }

  logout() {
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  get isLoggedIn(): boolean {
    return !!this.userSubject.value;
  }

  get user(): User | null {
    return this.userSubject.value;
  }
}

