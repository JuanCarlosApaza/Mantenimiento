export interface usuarios {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  estado: boolean;
  fecha_creacion: Date;
}
export interface usuarios_form {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
}
