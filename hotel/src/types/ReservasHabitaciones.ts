import type { habitaciones } from "./Habitaciones";
import type { reservas } from "./Reservas";

export interface reservas_habitaciones {
  id: number;
  id_habitacion: habitaciones;
  id_reserva: reservas;
  fecha_creacion: Date;
}
export interface reservas_habitaciones_form {
  id_habitacion: number;
  id_reserva: number;
}
