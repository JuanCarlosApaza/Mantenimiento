import React, { useState } from 'react';
import { ShoppingCart, Calendar, DollarSign, Clock, CheckCircle, Plus } from 'lucide-react';
import { consumption, reservations, services, users, rooms } from '../utils/data';

const ConsumptionPage: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const statusFilters = [
    { value: 'all', label: 'Todos' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'paid', label: 'Pagados' }
  ];

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-green-100 text-green-800'
  };

  const statusIcons = {
    pending: Clock,
    paid: CheckCircle
  };

  const statusLabels = {
    pending: 'Pendiente',
    paid: 'Pagado'
  };

  const filteredConsumption = selectedStatus === 'all' 
    ? consumption 
    : consumption.filter(item => item.status === selectedStatus);

  const getReservation = (reservationId: string) => 
    reservations.find(r => r.id === reservationId);

  const getService = (serviceId: string) => 
    services.find(s => s.id === serviceId);

  const getUser = (reservation: any) => 
    users.find(u => u.id === reservation?.userId);

  const getRoom = (reservation: any) => 
    rooms.find(r => r.id === reservation?.roomId);

  const totalConsumption = consumption.reduce((sum, item) => sum + item.amount, 0);
  const pendingAmount = consumption
    .filter(item => item.status === 'pending')
    .reduce((sum, item) => sum + item.amount, 0);
  const paidAmount = consumption
    .filter(item => item.status === 'paid')
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Control de Consumo</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Consumo
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Consumos</p>
              <p className="text-2xl font-bold text-gray-900">€{totalConsumption}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pendientes</p>
              <p className="text-2xl font-bold text-yellow-600">€{pendingAmount}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pagados</p>
              <p className="text-2xl font-bold text-green-600">€{paidAmount}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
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

      {/* Consumption List */}
      <div className="space-y-4">
        {filteredConsumption.map(item => {
          const reservation = getReservation(item.reservationId);
          const service = getService(item.serviceId);
          const user = getUser(reservation);
          const room = getRoom(reservation);
          const StatusIcon = statusIcons[item.status];

          return (
            <div key={item.id} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-lg font-semibold text-gray-900">#{item.id}</span>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${statusColors[item.status]}`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {statusLabels[item.status]}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 font-medium">Cliente</p>
                      <p className="text-gray-900 font-semibold">{user?.name}</p>
                      <p className="text-gray-600">Hab. #{room?.number}</p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Servicio</p>
                      <p className="text-gray-900 font-semibold">{service?.name}</p>
                      <p className="text-gray-600 capitalize">{service?.category}</p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Cantidad & Fecha</p>
                      <p className="text-gray-900 font-semibold">
                        {item.quantity} unidad{item.quantity > 1 ? 'es' : ''}
                      </p>
                      <p className="text-gray-600 flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(item.date).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Importe</p>
                      <p className="text-gray-900 font-bold text-lg flex items-center">
                        <DollarSign className="h-4 w-4 mr-1" />
                        €{item.amount}
                      </p>
                      <p className="text-gray-600 text-xs">
                        €{service?.price} x {item.quantity}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-2">
                  {item.status === 'pending' && (
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                      Marcar Pagado
                    </button>
                  )}
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Ver Detalles
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    Editar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Consumption Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Nuevo Consumo</h2>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Reserva
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Seleccionar reserva</option>
                  {reservations.map(reservation => {
                    const user = getUser(reservation);
                    const room = getRoom(reservation);
                    return (
                      <option key={reservation.id} value={reservation.id}>
                        #{reservation.id} - {user?.name} (Hab. {room?.number})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Servicio
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Seleccionar servicio</option>
                  {services.filter(s => s.available).map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} - €{service.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cantidad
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
                  Fecha
                </label>
                <input
                  type="date"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue={new Date().toISOString().split('T')[0]}
                />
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
                  Registrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Recent Consumption */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Servicios Más Consumidos</h3>
        <div className="space-y-3">
          {services.slice(0, 4).map(service => {
            const serviceConsumption = consumption.filter(c => c.serviceId === service.id);
            const totalQuantity = serviceConsumption.reduce((sum, c) => sum + c.quantity, 0);
            const totalAmount = serviceConsumption.reduce((sum, c) => sum + c.amount, 0);
            
            return (
              <div key={service.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{service.name}</p>
                  <p className="text-sm text-gray-600">{totalQuantity} consumos</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">€{totalAmount}</p>
                  <p className="text-sm text-gray-600">€{service.price}/unidad</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ConsumptionPage;