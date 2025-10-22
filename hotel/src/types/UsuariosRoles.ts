import type { roles } from "./Roles";
import type { usuarios } from "./usuarios";

export interface usuarios_roles {
  id: number;
  id_rol: roles;
  id_usuario: usuarios;
  fecha_creacion: Date;
}
export interface usuarios_roles_form {
  id_rol: number;
  id_usuario: number;
}
