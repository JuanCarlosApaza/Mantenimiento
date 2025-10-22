import type { reservas } from "./Reservas";

export interface registros{
    id: number;
    hora_cierre: Date;
    total:number;
    estado:boolean;
    id_reserva:reservas;
    fecha_creacion:Date;
}
export interface registros_form{
    hora_cierre: Date;
    total:number;
    id_reserva:number;
}