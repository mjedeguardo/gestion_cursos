import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../core/services/usuario';
import { Usuario } from '../../core/services/mock-api';
import { EstadoPipe } from '../../shared/pipes/estado-pipe';
import { ResaltarDirective } from '../../shared/directives/resaltar';
import { AuthService } from '../../core/services/auth'; 

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, EstadoPipe, ResaltarDirective],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.scss'
})
export class UsuariosComponent implements OnInit {
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);
  private authService = inject(AuthService); 

  rol = this.authService.getRol(); 

  usuarios: Usuario[] = [];
  mostrarModal = false;
  editando = false;
  usuarioActual: Usuario = { id_usuario: 0, dni: '', nombre: '', apellido: '', email: '', estado: 1, id_rol: 1 };

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = [...data]; 
        this.cdr.detectChanges(); 
      },
      error: (err) => console.error('Error al cargar:', err)
    });
  }

resetFormulario(): Usuario {
  // Por defecto creará un Profesor, para que el admin no cree estudiantes aquí
  return { id_usuario: 0, dni: '', nombre: '', apellido: '', email: '', estado: 1, id_rol: 2 };
}

  abrirModalCrear() {
    this.editando = false;
    this.usuarioActual = this.resetFormulario();
    this.mostrarModal = true;
  }

  abrirModalEditar(user: Usuario) {
    this.editando = true;
    this.usuarioActual = { ...user };
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
  }

  guardar() {
    if (this.editando) {
      this.usuarioService.updateUsuario(this.usuarioActual.id_usuario, this.usuarioActual).subscribe(() => {
        this.cargarUsuarios();
        this.cerrarModal();
      });
    } else {
      this.usuarioService.createUsuario(this.usuarioActual).subscribe(() => {
        this.cargarUsuarios();
        this.cerrarModal();
      });
    }
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
      this.usuarioService.deleteUsuario(id).subscribe(() => {
        this.cargarUsuarios();
      });
    }
  }
}