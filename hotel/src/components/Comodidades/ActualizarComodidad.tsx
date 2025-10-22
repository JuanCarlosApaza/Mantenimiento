import { useEffect, useState, type FormEvent } from "react";
import type { comodidadesform } from "../../types/Comodidades";
import {
  obtenerComodidad,
  actualizarComodidad, 
} from "../../services/comodidades/CRUD_comodidades";
import Formulario from "../Formulario";
import InputField from "../Input";
import Button from "../Button";
import { useParams } from "react-router-dom";
import CambiarEstado from "../CambiarEstado";

const ActualizarComodidad = () => {
  const { id } = useParams<{ id: string }>();
  const [comodidades, setcomodidades] = useState<comodidadesform>({
    nombre: "",
    descripcion: "",
    estado: true,
  });

  useEffect(() => {
    const obtenerdatos = async () => {
      try {
        if (!id) return;

        const respuesta = await obtenerComodidad(Number(id));
        if (respuesta.ok && respuesta.data) {
          setcomodidades(respuesta.data);
        } else {
          console.error("Error al obtener comodidad:", respuesta.error);
        }
      } catch (error) {
        console.error("Error inesperado:", error);
      }
    };
    obtenerdatos();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setcomodidades((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleEstadoChange = (nuevoEstado: boolean) => {
  setcomodidades((prev) => ({
    ...prev,
    estado: nuevoEstado,  
  }));
};

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (!id) return;

      const actualizar = await actualizarComodidad(Number(id), comodidades);
      if (actualizar.ok) {
        console.log(" Producto actualizado con éxito:", actualizar.data);
      } else {
        console.error(" Error al actualizar:", actualizar.error);
      }
    } catch (error) {
      console.error(" Error inesperado al actualizar producto:", error);
    }
  };

  return (
    <div className="flex min-h-screen justify-center items-center mx-auto px-6">
      <form onSubmit={handleSubmit}>
        <Formulario
          titulo="Actualizar Comodidad"
          color_titulo="white"
          color_etiqueta="black"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 mx-auto rounded-xl shadow-lg w-full max-w-3xl">
            <div>
              <InputField
                type="text"
                name="nombre"
                label="Nombre"
                value={comodidades.nombre}
                onChange={handleChange}
                placeholder="Escribe algo..."
                bgColor="white"
                textColor="black"
                labelColor="black"
              />
            </div>
            <div>
              <InputField
                type="text"
                name="descripcion"
                label="Descripcion"
                value={comodidades.descripcion}
                onChange={handleChange}
                placeholder="Escribe algo..."
                bgColor="white"
                textColor="black"
                labelColor="black"
              />
            </div>
            <CambiarEstado onSelect={handleEstadoChange} estado={comodidades.estado}/>

            <div>
              <Button color="white" texto="ACTUALIZAR" color_fondo="black" />
            </div>
          </div>
        </Formulario>
      </form>
    </div>
  );
};
export default ActualizarComodidad;
