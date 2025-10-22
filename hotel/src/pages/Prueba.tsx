import { useEffect, useState } from "react";
import ComboBox from "../components/ComboBox";
import { listarComodidadesFiltro } from "../services/comodidades/CRUD_comodidades";

interface Opcion {
  id: number;
  nombre: string;
}

const Prueba = () => {
  const [opciones, setOpciones] = useState<Opcion[]>([]);

  const cargarDatos = async () => {
    const datos = await listarComodidadesFiltro(true);
    if (datos.ok && datos.data) {
      setOpciones(datos.data);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleSelect = (id: number) => {
    console.log("ID seleccionado:", id);
  };

  return <ComboBox opciones={opciones} onSelect={handleSelect} />;
};

export default Prueba;
