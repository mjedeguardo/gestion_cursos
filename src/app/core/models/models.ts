export interface Usuario { id_usuario: number; dni: string; nombre: string; apellido: string; email: string; estado: number; id_rol: number; }
export interface Usuario { 
  id_usuario: number; 
  dni: string; 
  nombre: string; 
  apellido: string; 
  email: string; 
  estado: number; 
  id_rol: number; 
}

export interface Alumno { 
  id_alumno: number; 
  id_usuario: number; 
  dni_apoderado: string; 
  telefono: string; 
  fecha_nacimiento: string; 
  nombre?: string;
  apellido?: string;
}

export interface Curso { 
  id_curso: number; 
  id_seccion: number; 
  nombre: string; 
  descripcion: string; 
  estado: number; 
}

export interface NotaCurso { 
  id_nota: number; 
  id_curso: number; 
  id_alumno: number; 
  nombre_evaluacion: string; 
  calificacion: number; 
  ponderacion: number; 
  nombre_curso?: string;
}
export interface Curso { id_curso: number; id_seccion: number; nombre: string; descripcion: string; estado: number; }
export interface NotaCurso { id_nota: number; id_curso: number; id_alumno: number; nombre_evaluacion: string; calificacion: number; ponderacion: number; }