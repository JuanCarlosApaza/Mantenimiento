import type { reservas } from "./Reservas";
import type { servicios } from "./Servicios";

export interface reservas_servicios{
    id: number;
    id_reserva: reservas;
    id_servicio: servicios;
    fecha_creacion: Date;
}
export interface reservas_servicios_form{
    id_reserva: number;
    id_servicio: number;
}