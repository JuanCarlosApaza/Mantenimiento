import type { reservas } from "./Reservas";
import type { usuarios } from "./usuarios";

export interface reservas_clientes {
  id: number;
  id_reserva: reservas;
  id_cliente: usuarios;
  fecha_creacion: Date;
}
export interface reservas_clientes_form {
  id_reserva: number;
  id_cliente: number;
}
