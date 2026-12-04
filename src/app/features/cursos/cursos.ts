import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../core/services/curso';
import { Curso } from '../../core/services/mock-api';
import { EstadoPipe } from '../../shared/pipes/estado-pipe'; // <-- Agregamos el "-pipe
import { ResaltarDirective } from '../../shared/directives/resaltar';
import { AuthService } from '../../core/services/auth'; // <-- 1. IMPORTAR

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CommonModule, FormsModule, EstadoPipe, ResaltarDirective],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss'
})
export class CursosComponent implements OnInit {
  private cursoService = inject(CursoService);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService); // <-- 2. INYECTAR

  rol = this.authService.getRol(); // <-- 3. CREAR LA VARIABLE

  cursos: Curso[] = [];
  mostrarModal = false;
  editando = false;
  // Asegúrate de tener id_seccion: 1 por defecto
  cursoActual: Curso = { id_curso: 0, id_seccion: 1, nombre: '', descripcion: '', estado: 1 };

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos() {
    this.cursoService.getCursos().subscribe({
      next: (data) => {
        this.cursos = [...data];
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar cursos:', err)
    });
  }

  resetFormulario(): Curso {
    return { id_curso: 0, id_seccion: 1, nombre: '', descripcion: '', estado: 1 };
  }

  abrirModalCrear() {
    this.editando = false;
    this.cursoActual = this.resetFormulario();
    this.mostrarModal = true;
  }

  abrirModalEditar(curso: Curso) {
    this.editando = true;
    this.cursoActual = { ...curso };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  guardar() {
    if (this.editando) {
      this.cursoService.updateCurso(this.cursoActual.id_curso, this.cursoActual).subscribe(() => {
        this.cargarCursos();
        this.cerrarModal();
      });
    } else {
      this.cursoService.createCurso(this.cursoActual).subscribe(() => {
        this.cargarCursos();
        this.cerrarModal();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar este curso?')) {
      this.cursoService.deleteCurso(id).subscribe(() => {
        this.cargarCursos();
      });
    }
  }
}