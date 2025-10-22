import {
  Users,
  Bed,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  Star,
  Award,
} from "lucide-react";
import { listarAutores } from "../services/autores/CRUD_autores";


const Inicio: React.FC = () => {
  const stats = [
    {
      label: "Huéspedes Activos",
      value: "127",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      label: "Habitaciones Ocupadas",
      value: "45/60",
      icon: Bed,
      color: "bg-green-500",
    },
    {
      label: "Reservas Hoy",
      value: "12",
      icon: Calendar,
      color: "bg-purple-500",
    },
    {
      label: "Ingresos del Mes",
      value: "€25,430",
      icon: DollarSign,
      color: "bg-yellow-500",
    },
  ];

  const recentActivity = [
    {
      action: "Nueva reserva",
      details: "Suite 301 - María González",
      time: "5 min",
      type: "reservation",
    },
    {
      action: "Check-in completado",
      details: "Habitación 205 - Carlos Ruiz",
      time: "15 min",
      type: "checkin",
    },
    {
      action: "Pago procesado",
      details: "€150 - Reserva #1234",
      time: "30 min",
      type: "payment",
    },
    {
      action: "Servicio solicitado",
      details: "Masaje - Hab. 301",
      time: "1h",
      type: "service",
    },
  ];
  const traerAutores = () => {
    const datos = listarAutores();
    console.log(datos);
  };

  return (
    <div className="p-6 space-y-8">
      {/* Hero Section */}

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Bienvenido al Panel de Control
            </h1>
            <p className="text-blue-100 text-lg">
              Gestiona tu hotel de manera eficiente y profesional
            </p>
            <button onClick={traerAutores}>Listar autores</button>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="bg-white/20 p-4 rounded-lg">
              <Award className="h-12 w-12" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Occupancy Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
            Ocupación de Habitaciones
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                Habitaciones Ocupadas
              </span>
              <span className="text-sm text-gray-600">75%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{ width: "75%" }}
              ></div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                Reservas del Mes
              </span>
              <span className="text-sm text-gray-600">82%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{ width: "82%" }}
              ></div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">
                Satisfacción Cliente
              </span>
              <span className="text-sm text-gray-600">94%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-yellow-500 h-3 rounded-full"
                style={{ width: "94%" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2 text-blue-600" />
            Actividad Reciente
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === "reservation"
                      ? "bg-purple-500"
                      : activity.type === "checkin"
                      ? "bg-green-500"
                      : activity.type === "payment"
                      ? "bg-yellow-500"
                      : "bg-blue-500"
                  }`}
                ></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-600 truncate">
                    {activity.details}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Acciones Rápidas
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center">
            <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">
              Nueva Reserva
            </span>
          </button>
          <button className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center">
            <Users className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">Check-in</span>
          </button>
          <button className="p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors text-center">
            <DollarSign className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">
              Procesar Pago
            </span>
          </button>
          <button className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center">
            <Star className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-gray-900">
              Ver Reseñas
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Inicio;
