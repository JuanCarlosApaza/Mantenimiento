import type { Autores } from "../../types/autores";
import { supabase } from "../Supabase_Cliente";

// ====== LISTAR TODOS ======
export const listarAutores = async (): Promise<Autores[]> => {
  const { data, error } = await supabase.from("autores").select("*");
  if (error) {
    console.log("Error listarAutores:", error);
    return [];
  }
  return data || [];
};

// ====== OBTENER AUTOR POR ID (WHERE) ======
export const obtenerAutorPorId = async (id: number): Promise<Autores | null> => {
  const { data, error } = await supabase
    .from("autores")
    .select("*")
    .eq("id", id)
    .single(); 
  if (error) {
    console.log("Error obtenerAutorPorId:", error);
    return null;
  }
  return data;
};

// ====== CREAR AUTOR ======
export const crearAutor = async (autor: Omit<Autores, "id">): Promise<Autores | null> => {
  const { data, error } = await supabase
    .from("autores")
    .insert([autor])
    .select()
    .single(); 
  if (error) {
    console.log("Error crearAutor:", error);
    return null;
  }
  return data;
};

// ====== ACTUALIZAR AUTOR ======
export const actualizarAutor = async (id: number, autor: Partial<Autores>): Promise<Autores | null> => {
  const { data, error } = await supabase
    .from("autores")
    .update(autor)
    .eq("id", id)
    .select()
    .single();
  if (error) {
    console.log("Error actualizarAutor:", error);
    return null;
  }
  return data;
};

// ====== ELIMINAR AUTOR ======
export const eliminarAutor = async (id: number): Promise<boolean> => {
  const { error } = await supabase
    .from("autores")
    .delete()
    .eq("id", id);
  if (error) {
    console.log("Error eliminarAutor:", error);
    return false;
  }
  return true;
};
