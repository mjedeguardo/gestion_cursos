import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, delay, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/login'; // <-- Ruta de  API real

  login(credentials: any): Observable<any> {
    // Hacemos la petición POST a nuestro servidor Node.js
    return this.http.post<any>(this.apiUrl, credentials).pipe(
      tap((res: any) => {
        if (res && res.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('rol', res.rol);
          localStorage.setItem('nombre', res.nombre || '');
        }
      })
    );
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getRol(): number {
    return Number(localStorage.getItem('rol'));
  }

  logout() {
    localStorage.clear();
  }
}