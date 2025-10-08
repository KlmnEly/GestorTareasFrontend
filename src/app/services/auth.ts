// auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface UserData {
  id: number;
  username: string;
  roleId: number;
}

interface LoginResponse {
  message: string;
  token: string;
  user_data: UserData;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/v1/auth/login';

  constructor(private http: HttpClient) {}

login(credentials: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl, credentials).pipe(
      tap(response => {
        const token = response.token;
        const roleId = response.user_data.roleId;
        const username = response.user_data.username;
        
        this.saveAuthData(token, roleId, username);
      })
    );
  }

  private saveAuthData(token: string, roleId: number, username: string): void {
    localStorage.setItem('authToken', token);
    
    localStorage.setItem('roleId', roleId.toString());
    
    localStorage.setItem('username', username);

    console.log(`Usuario ${username} autenticado. Datos guardados en localStorage.`);
  }
  
  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('roleId');
    localStorage.removeItem('username');
  }
}