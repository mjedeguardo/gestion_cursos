import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotaService } from '../../core/services/nota';
import { CursoService } from '../../core/services/curso';
import { AlumnoService } from '../../core/services/alumno';
import { NotaCurso, Curso, Alumno } from '../../core/models/models';
import { ResaltarDirective } from '../../shared/directives/resaltar';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-notas',
  standalone: true,
  imports: [CommonModule, FormsModule, ResaltarDirective],
  templateUrl: './notas.html',
  styleUrl: './notas.scss'
})
export class NotasComponent implements OnInit {
  private notaService = inject(NotaService);
  private cursoService = inject(CursoService);
  private alumnoService = inject(AlumnoService);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);

  rol = this.authService.getRol();
  notas: NotaCurso[] = [];
  listaCursos: Curso[] = [];
  listaAlumnos: Alumno[] = [];
  
  mostrarModal = false;
  editando = false;
  notaActual: NotaCurso = { id_nota: 0, id_curso: 1, id_alumno: 1, nombre_evaluacion: 'Examen Parcial', calificacion: 0, ponderacion: 0.40 };

  // Variables para el Reporte (Admin)
  mostrarReporte = false;
  reporteAlumnoId: number = 1;
  reporteCursoId: number = 1;
  promedioReporte: number = 0;

  ngOnInit(): void { 
    this.cargarCombos();
    
    // Si es Estudiante (rol 3), pedimos solo sus notas
    if (this.rol === 3) {
      const id_usuario = Number(localStorage.getItem('id_usuario'));
      this.notaService.getNotasPorAlumno(id_usuario).subscribe(data => {
        this.notas = [...data];
        this.cdr.detectChanges();
      });
    } else {
      // Si es Admin o Profesor, pedimos todas
      this.cargarNotas(); 
    }
  }

  cargarNotas() {
    this.notaService.getNotas().subscribe(data => {
      this.notas = [...data];
      this.cdr.detectChanges();
      this.actualizarPromedio(); 
    });
  }

  cargarCombos() {
    this.cursoService.getCursos().subscribe(data => this.listaCursos = data);
    this.alumnoService.getAlumnos().subscribe(data => this.listaAlumnos = data);
  }

  actualizarPonderacion() {
    if (this.notaActual.nombre_evaluacion === 'Examen Parcial') this.notaActual.ponderacion = 0.40;
    if (this.notaActual.nombre_evaluacion === 'Examen Final') this.notaActual.ponderacion = 0.60;
  }

  actualizarPromedio() {
    const notasAlumno = this.notas.filter(n => n.id_alumno === Number(this.reporteAlumnoId) && n.id_curso === Number(this.reporteCursoId));
    let promedio = 0;
    notasAlumno.forEach(n => { promedio += (n.calificacion * n.ponderacion); });
    this.promedioReporte = promedio;
  }

  verReporte() { this.mostrarReporte = true; this.actualizarPromedio(); }
  cerrarReporte() { this.mostrarReporte = false; }

  resetFormulario(): NotaCurso { return { id_nota: 0, id_curso: 1, id_alumno: 1, nombre_evaluacion: 'Examen Parcial', calificacion: 0, ponderacion: 0.40 }; }
  
  abrirModalCrear() { this.editando = false; this.notaActual = this.resetFormulario(); this.mostrarModal = true; }
  abrirModalEditar(nota: NotaCurso) { this.editando = true; this.notaActual = { ...nota }; this.mostrarModal = true; }
  cerrarModal() { this.mostrarModal = false; }

  guardar() {
    if (this.notaActual.calificacion < 0 || this.notaActual.calificacion > 20) {
      alert('La calificación debe estar entre 0 y 20');
      return;
    }

    if (!this.editando) {
      const notaDuplicada = this.notas.find(n => 
        n.id_alumno === Number(this.notaActual.id_alumno) && 
        n.id_curso === Number(this.notaActual.id_curso) && 
        n.nombre_evaluacion === this.notaActual.nombre_evaluacion
      );
      if (notaDuplicada) {
        alert(`⚠️ El alumno ya tiene una nota registrada para "${this.notaActual.nombre_evaluacion}" en este curso.`);
        return;
      }
    }

    if (this.editando) {
      this.notaService.updateNota(this.notaActual.id_nota, this.notaActual).subscribe(() => { this.cargarNotas(); this.cerrarModal(); });
    } else {
      this.notaService.createNota(this.notaActual).subscribe(() => { this.cargarNotas(); this.cerrarModal(); });
    }
  }
}