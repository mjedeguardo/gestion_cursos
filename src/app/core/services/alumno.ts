import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AlumnoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/alumnos';

  getAlumnos(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  createAlumno(alumno: any): Observable<any> { return this.http.post<any>(this.apiUrl, alumno); }
  updateAlumno(id: number, alumno: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}`, alumno); }
  deleteAlumno(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}