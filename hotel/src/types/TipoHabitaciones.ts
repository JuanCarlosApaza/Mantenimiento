export interface tipo_habitaciones{
    id: number;
    nombre:string;
    descripcion: string;
    precio: number;
    capacidad: number;
    estado: boolean;
    fecha_creacion: Date;

}
export interface tipo_habitacion_form{
    nombre: string;
    descripcion:string;
    precio: number;
    capacidad:number;
}