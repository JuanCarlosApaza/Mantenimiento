import { useState, type FormEvent } from "react";
import type { comodidadesform } from "../../types/Comodidades";
import { crearComodidad } from "../../services/comodidades/CRUD_comodidades";
import Formulario from "../../components/Formulario";
import InputField from "../../components/Input";
import Button from "../../components/Button";


const CrearComodidad = () => {
  const [comodidades, setcomodidades] = useState<comodidadesform>({
    nombre: "",
    descripcion: "",
    estado: true,
  });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setcomodidades((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const agregar = await crearComodidad(comodidades);
      if (agregar.ok) {
        console.log("✅ Producto agregado con éxito:", agregar.data);
        setcomodidades({
          nombre: "",
          descripcion: "",
          estado: true,
        });
      }
    } catch (error) {
      console.error("❌ Error al agregar producto:", error);
    }
  };
  return (
    <>
      <div className="flex min-h-screen justify-center items-center mx-auto px-6">
        <form onSubmit={handleSubmit}>
          <Formulario
            titulo="Formulario"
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
              <div>
                <Button color="white" texto="ENVIAR" color_fondo="black" />
              </div>
            </div>
          </Formulario>
        </form>
      </div>
    </>
  );
};

export default CrearComodidad;
