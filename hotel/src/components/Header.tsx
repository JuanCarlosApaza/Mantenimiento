import { Hotel } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const indices = [
    { to: "/inicio", label: "Inicio" },
    { to: "/habitaciones", label: "Habitaciones" },
    { to: "/reservas", label: "Reservas" },
    { to: "/servicios", label: "Servicios" },
    { to: "/pagos", label: "Pagos" },
    { to: "/usuarios", label: "Usuarios" },
    { to: "/tablacomodidades", label: "Comodidades" },
  ];
  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Hotel className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Hotel Paradise
                </h1>
                <p className="text-xs text-gray-500">Gestión Hotelera</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {indices.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-gray-700 font-medium hover:text-blue-600 transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
