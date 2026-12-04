import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlumnoService } from '../../core/services/alumno';
import { ResaltarDirective } from '../../shared/directives/resaltar';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [CommonModule, FormsModule, ResaltarDirective],
  templateUrl: './alumnos.html',
  styleUrl: './alumnos.scss'
})
export class AlumnosComponent implements OnInit {
  private alumnoService = inject(AlumnoService);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService);

  rol = this.authService.getRol();
  alumnos: any[] = [];
  mostrarModal = false;
  editando = false;
  
  alumnoActual: any = {
    id_alumno: 0, id_usuario: 0,
    nombre: '', apellido: '', dni: '', email: '',
    dni_apoderado: '', telefono: '', fecha_nacimiento: ''
  };

  ngOnInit(): void { this.cargarAlumnos(); }

  cargarAlumnos() {
    this.alumnoService.getAlumnos().subscribe(data => {
      this.alumnos = [...data];
      this.cdr.detectChanges();
    });
  }

  soloNumeros(event: any) {
    const input = event.target;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.alumnoActual.telefono = input.value;
  }

  resetFormulario() { 
    return { id_alumno: 0, id_usuario: 0, nombre: '', apellido: '', dni: '', email: '', dni_apoderado: '', telefono: '', fecha_nacimiento: '' }; 
  }

  abrirModalCrear() { 
    this.editando = false; 
    this.alumnoActual = this.resetFormulario(); 
    this.mostrarModal = true; 
  }

  abrirModalEditar(alumno: any) { 
    this.editando = true; 
    // Al editar, solo cargamos los datos del alumno (no los del usuario)
    this.alumnoActual = { ...alumno }; 
    this.mostrarModal = true; 
  }

  cerrarModal() { this.mostrarModal = false; }

  guardar() {
    if (!this.alumnoActual.telefono || this.alumnoActual.telefono.length !== 9) {
      alert('El teléfono debe tener exactamente 9 dígitos.');
      return;
    }

    if (this.editando) {
      // Si es edición, solo actualizamos la tabla alumno
      this.alumnoService.updateAlumno(this.alumnoActual.id_alumno, this.alumnoActual).subscribe({
        next: () => { this.cargarAlumnos(); this.cerrarModal(); },
        error: (err) => alert(err.error.error || 'Error al actualizar')
      });
    } else {
      // Si es creación, enviamos todo para que se cree el usuario
      this.alumnoService.createAlumno(this.alumnoActual).subscribe({
        next: (res: any) => { 
          alert(`✅ Alumno registrado.\n\nCredenciales de acceso:\nEmail: ${res.credenciales.email}\nContraseña: ${res.credenciales.password}`);
          this.cargarAlumnos(); 
          this.cerrarModal(); 
        },
        error: (err) => alert(err.error.error || 'Error al crear alumno')
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar alumno?')) this.alumnoService.deleteAlumno(id).subscribe(() => this.cargarAlumnos());
  }
}