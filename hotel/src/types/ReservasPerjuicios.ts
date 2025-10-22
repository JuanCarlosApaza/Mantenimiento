import type { perjuicios } from "./Perjuicios";
import type { reservas } from "./Reservas";

export interface reservas_perjuicios{
    id: number;
    id_reserva:reservas;
    id_perjuicio:perjuicios;
    fecha_creacion:Date;
}
export interface reservas_perjuicios_form{
    id_reserva:number;
    id_perjuicio:number;
}