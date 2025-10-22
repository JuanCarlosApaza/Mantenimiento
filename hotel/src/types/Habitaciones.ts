import type { imagenes } from "./Imagenes";
import type { tipo_habitaciones } from "./TipoHabitaciones";

export interface habitaciones {
  id: number;
  numero_habitacion: number;
  piso: number;
  id_tipo: tipo_habitaciones;
  imagen_id: imagenes;
}
export interface habitaciones_form {
  numero_habitacion: number;
  piso: number;
  id_tipo: number;
  imagen_id: number;
}
