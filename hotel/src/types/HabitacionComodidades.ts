import type { reservas } from "./Reservas";
import type { servicios } from "./Servicios";

export interface habitaciones_Comodidades{
    id: number;
    id_reserva:reservas;
    id_servicio: servicios;
    fecha_creacion: Date;
}
export interface habitaciones_Comodidades_Form{
    id_reserva:reservas;
    id_servicio: servicios;
}