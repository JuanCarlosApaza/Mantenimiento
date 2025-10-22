import { useEffect, useState } from "react";
import type { comodidades } from "../../types/Comodidades";
import { listarComodidades } from "../../services/comodidades/CRUD_comodidades";
import Tablas from "../../components/Tabla";
import { Link } from "react-router-dom";

const TablaComodidades = () => {
  const [comodidades, setComodidades] = useState<comodidades[]>([]);

  const manejarEliminar = (id: number) => {
    setComodidades((prev) =>
      prev.map((c) => (c.id === id ? { ...c, estado: false } : c))
    );
  };

  useEffect(() => {
    const obtenerComodidades = async () => {
      try {
        const respuesta = await listarComodidades();
        if (respuesta.ok && respuesta.data) {
          setComodidades(respuesta.data);
        } else {
          console.error("Error al listar comodidades:", respuesta.error);
        }
      } catch (error) {
        console.error("Error inesperado al obtener comodidades:", error);
      }
    };

    obtenerComodidades();
  }, []);

  const columnas = [
    { key: "id", label: "ID" },
    { key: "nombre", label: "NOMBRE DE LA COMODIDAD" },
    { key: "descripcion", label: "DESCRIPCION" },
    { key: "estado", label: "ESTADO" },
  ];

  return (
    <>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 text-center">
        LISTA COMODIDADES
      </h1>
      <Link className="bg-amber-600 text-black p-4" to={"/crearcomodidades"}>Crear Comodidades</Link>

      <div className="space-y-4">
        <Tablas
          datos={comodidades}
          columnas={columnas}
          onEliminar={manejarEliminar}
        />
      </div>
    </>
  );
};

export default TablaComodidades;
