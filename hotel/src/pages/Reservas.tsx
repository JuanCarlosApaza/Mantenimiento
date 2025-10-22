import React, { useState } from 'react';
import { Calendar, Users, Clock, CheckCircle, XCircle, AlertCircle, Plus } from 'lucide-react';
import { reservations, rooms, users } from '../utils/data';

const Reservations: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const statusFilters = [
    { value: 'all', label: 'Todas' },
    { value: 'confirmed', label: 'Confirmadas' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'cancelled', label: 'Canceladas' },
    { value: 'completed', label: 'Completadas' }
  ];

  const statusColors = {
    confirmed: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800'
  };

  const statusIcons = {
    confirmed: CheckCircle,
    pending: Clock,
    cancelled: XCircle,
    completed: AlertCircle
  };

  const statusLabels = {
    confirmed: 'Confirmada',
    pending: 'Pendiente',
    cancelled: 'Cancelada',
    completed: 'Completada'
  };

  const filteredReservations = selectedStatus === 'all' 
    ? reservations 
    : reservations.filter(reservation => reservation.status === selectedStatus);

  const getUser = (userId: string) => users.find(u => u.id === userId);
  const getRoom = (roomId: string) => rooms.find(r => r.id === roomId);

  const calculateNights = (checkIn: string, checkOut: string) => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Reservas</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nueva Reserva
        </button>
      </div>

      {/* Status Filters */}
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map(status => (
            <button
              key={status.value}
              onClick={() => setSelectedStatus(status.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedStatus === status.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reservations List */}
      <div className="space-y-4">
        {filteredReservations.map(reservation => {
          const user = getUser(reservation.userId);
          const room = getRoom(reservation.roomId);
          const nights = calculateNights(reservation.checkIn, reservation.checkOut);
          const StatusIcon = statusIcons[reservation.status];

          return (
            <div key={reservation.id} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-lg font-semibold text-gray-900">#{reservation.id}</span>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${statusColors[reservation.status]}`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {statusLabels[reservation.status]}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 font-medium">Huésped</p>
                      <p className="text-gray-900 font-semibold">{user?.name}</p>
                      <p className="text-gray-600">{user?.email}</p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Habitación</p>
                      <p className="text-gray-900 font-semibold">#{room?.number}</p>
                      <p className="text-gray-600 capitalize">{room?.type}</p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Fechas</p>
                      <p className="text-gray-900 font-semibold flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(reservation.checkIn).toLocaleDateString('es-ES')}
                      </p>
                      <p className="text-gray-600">
                        hasta {new Date(reservation.checkOut).toLocaleDateString('es-ES')}
                      </p>
                      <p className="text-xs text-gray-500">{nights} noche{nights > 1 ? 's' : ''}</p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Detalles</p>
                      <p className="text-gray-900 font-semibold flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {reservation.guests} huésped{reservation.guests > 1 ? 's' : ''}
                      </p>
                      <p className="text-blue-600 font-bold">€{reservation.totalAmount}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Ver Detalles
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    Editar
                  </button>
                  {reservation.status === 'confirmed' && (
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                      Check-in
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Reservation Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Nueva Reserva</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cliente
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Seleccionar cliente</option>
                    {users.filter(u => u.role === 'guest').map(user => (
                      <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Habitación
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Seleccionar habitación</option>
                    {rooms.filter(r => r.status === 'available').map(room => (
                      <option key={room.id} value={room.id}>
                        #{room.number} - {room.type} (€{room.price}/noche)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Entrada
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Salida
                  </label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Número de Huéspedes
                </label>
                <input
                  type="number"
                  min="1"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Servicios Adicionales
                </label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {/* Add checkboxes for services */}
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">Desayuno</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">Masaje</span>
                  </label>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Crear Reserva
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {statusFilters.slice(1).map(status => {
          const count = reservations.filter(r => r.status === status.value).length;
          const StatusIcon = statusIcons[status.value as keyof typeof statusIcons];
          
          return (
            <div key={status.value} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{status.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{count}</p>
                </div>
                <div className={`p-3 rounded-lg ${statusColors[status.value as keyof typeof statusColors]?.replace('text-', 'bg-').replace('-800', '-100')} bg-opacity-20`}>
                  <StatusIcon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Reservations;