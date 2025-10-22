export interface consumos{
    id:number;
    nombre:string;
    precio: number;
    estado:boolean;
    fecha_creacion:Date;
}
export interface consumosform{
    nombre: string;
    precio: number;
}