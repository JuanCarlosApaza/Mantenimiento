import type { comodidades, comodidadesform } from "../../types/Comodidades";
import { supabase } from "../Supabase_Cliente";

// ====== CREAR ======
export const crearComodidad = async (
  comodidad: comodidadesform
): Promise<{ ok: boolean; data?: comodidades; error?: string }> => {
  const { data, error } = await supabase
    .from("comodidades")
    .insert([comodidad])
    .select()
    .single();

  if (error) {
    console.error("Error crearComodidad:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
};

// ====== LISTAR ======
export const listarComodidades = async (): Promise<{
  ok: boolean;
  data?: comodidades[];
  error?: string;
}> => {
  const { data, error } = await supabase.from("comodidades").select("*");

  if (error) {
    console.error("Error listarComodidades:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
};
// ====== LISTARCONFILTRO ======
export const listarComodidadesFiltro = async (id:boolean): Promise<{
  ok: boolean;
  data?: comodidades[];
  error?: string;
}> => {
  const { data, error } = await supabase.from("comodidades").select("*").eq("estado",id);

  if (error) {
    console.error("Error listarComodidades:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
};
// ====== OBTENER POR ID ======
export const obtenerComodidad = async (
  id: number
): Promise<{ ok: boolean; data?: comodidades; error?: string }> => {
  const { data, error } = await supabase
    .from("comodidades")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error obtenerComodidad:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
};

// ====== ACTUALIZAR ======
export const actualizarComodidad = async (
  id: number,
  comodidad: Partial<comodidadesform>
): Promise<{ ok: boolean; data?: comodidades; error?: string }> => {
  const { data, error } = await supabase
    .from("comodidades")
    .update(comodidad)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error actualizarComodidad:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true, data };
};


// ====== ELIMINAR ======
export const eliminarComodidad = async (
  id: number
): Promise<{ ok: boolean; error?: string }> => {
  const { error } = await supabase.from("comodidades").delete().eq("id", id);

  if (error) {
    console.error("Error eliminarComodidad:", error.message);
    return { ok: false, error: error.message };
  }

  return { ok: true };
};
