import type { usuarios } from "./usuarios";

export interface reservas {
  id: number;
  id_recepcionista: usuarios;
  hora_ingreso: Date;
  estado: boolean;
  fecha_creacion: Date;
}
export interface reservas_form {
  id_recepcionista: number;
  hora_ingreso: Date;
}
