import type { consumos } from "./Consumos";
import type { reservas } from "./Reservas";

export interface reservas_consumos {
  id: number;
  id_reserva: reservas;
  id_consumo: consumos;
  cantidad: number;
  fecha_creacion: Date;
}
export interface reservas_consumos_form {
  id_reserva: number;
  id_consumo: number;
  cantidad: number;
}
