import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NotaCurso } from '../models/models';

@Injectable({ providedIn: 'root' })
export class NotaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/notas';

  getNotas(): Observable<NotaCurso[]> { return this.http.get<NotaCurso[]>(this.apiUrl); }
  
  // NUEVO MÉTODO
  getNotasPorAlumno(id_usuario: number): Observable<NotaCurso[]> { 
    return this.http.get<NotaCurso[]>(`${this.apiUrl}/alumno/${id_usuario}`); 
  }

  createNota(nota: NotaCurso): Observable<NotaCurso> { return this.http.post<NotaCurso>(this.apiUrl, nota); }
  updateNota(id: number, nota: NotaCurso): Observable<NotaCurso> { return this.http.put<NotaCurso>(`${this.apiUrl}/${id}`, nota); }
  deleteNota(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}