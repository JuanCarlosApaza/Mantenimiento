import { Link } from "react-router-dom";
import { actualizarComodidad } from "../services/comodidades/CRUD_comodidades";

interface Column {
  key: string;
  label: string;
}

interface ListaProps {
  datos: any[];
  columnas: Column[];
  onEliminar: (id: number) => void;
}

const Tablas: React.FC<ListaProps> = ({ datos, columnas,  onEliminar }) => {
  const Eliminar = async (id: number) => {
    try {
      const cambios = { estado: false };
      await actualizarComodidad(id, cambios);

      onEliminar(id);
    } catch (error) {
      console.error("Error al desactivar comodidad:", error);
    }
  };

  return (
    <>
      {datos.map((registro, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                {columnas.map((col) => (
                  <div key={col.key}>
                    <p className="text-gray-500 font-medium">{col.label}</p>
                    <p className="text-gray-900 font-semibold">
                      {typeof registro[col.key] === "boolean"
                        ? registro[col.key]
                          ? "Activo"
                          : "Inactivo"
                        : registro[col.key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-2">
                <Link to={`/actualizarcomodidad/${registro.id}`}>
                 <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Editar
              </button>
                </Link>
             
              <button
                onClick={() => Eliminar(registro.id)}
                className="px-4 py-2 border bg-red-400 border-gray-300 rounded-lg text-white hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default Tablas;
