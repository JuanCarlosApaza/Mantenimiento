import React, { useState } from 'react';
import { CreditCard, Calendar, DollarSign, CheckCircle, Clock, XCircle, Plus, Filter } from 'lucide-react';
import { payments, reservations, users, rooms } from '../utils/data';


const Payments: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedMethod, setSelectedMethod] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const statusFilters = [
    { value: 'all', label: 'Todos' },
    { value: 'completed', label: 'Completados' },
    { value: 'pending', label: 'Pendientes' },
    { value: 'failed', label: 'Fallidos' }
  ];

  const methodFilters = [
    { value: 'all', label: 'Todos los métodos' },
    { value: 'cash', label: 'Efectivo' },
    { value: 'card', label: 'Tarjeta' },
    { value: 'transfer', label: 'Transferencia' }
  ];

  const statusColors = {
    completed: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    failed: 'bg-red-100 text-red-800'
  };

  const statusIcons = {
    completed: CheckCircle,
    pending: Clock,
    failed: XCircle
  };

  const statusLabels = {
    completed: 'Completado',
    pending: 'Pendiente',
    failed: 'Fallido'
  };

  const methodLabels = {
    cash: 'Efectivo',
    card: 'Tarjeta',
    transfer: 'Transferencia'
  };

  const methodColors = {
    cash: 'bg-green-50 text-green-700',
    card: 'bg-blue-50 text-blue-700',
    transfer: 'bg-purple-50 text-purple-700'
  };

  const filteredPayments = payments.filter(payment => {
    const statusMatch = selectedStatus === 'all' || payment.status === selectedStatus;
    const methodMatch = selectedMethod === 'all' || payment.method === selectedMethod;
    return statusMatch && methodMatch;
  });

  const getReservation = (reservationId: string) => 
    reservations.find(r => r.id === reservationId);

  const getUser = (reservation: any) => 
    users.find(u => u.id === reservation?.userId);

  const getRoom = (reservation: any) => 
    rooms.find(r => r.id === reservation?.roomId);

  const totalPayments = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const completedPayments = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);
  const pendingPayments = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Pagos</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Procesar Pago
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Pagos</p>
              <p className="text-2xl font-bold text-gray-900">€{totalPayments}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Completados</p>
              <p className="text-2xl font-bold text-green-600">€{completedPayments}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pendientes</p>
              <p className="text-2xl font-bold text-yellow-600">€{pendingPayments}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="h-5 w-5 text-gray-600" />
          <span className="font-medium text-gray-900">Filtros:</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
            <div className="flex flex-wrap gap-2">
              {statusFilters.map(status => (
                <button
                  key={status.value}
                  onClick={() => setSelectedStatus(status.value)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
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
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Método</label>
            <div className="flex flex-wrap gap-2">
              {methodFilters.map(method => (
                <button
                  key={method.value}
                  onClick={() => setSelectedMethod(method.value)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedMethod === method.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Payments List */}
      <div className="space-y-4">
        {filteredPayments.map(payment => {
          const reservation = getReservation(payment.reservationId);
          const user = getUser(reservation);
          const room = getRoom(reservation);
          const StatusIcon = statusIcons[payment.status];

          return (
            <div key={payment.id} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="text-lg font-semibold text-gray-900">#{payment.id}</span>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${statusColors[payment.status]}`}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {statusLabels[payment.status]}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${methodColors[payment.method]}`}>
                      {methodLabels[payment.method]}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 font-medium">Cliente</p>
                      <p className="text-gray-900 font-semibold">{user?.name}</p>
                      <p className="text-gray-600">Hab. #{room?.number}</p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Reserva</p>
                      <p className="text-gray-900 font-semibold">#{payment.reservationId}</p>
                      <p className="text-gray-600">
                        {reservation && new Date(reservation.checkIn).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Fecha de Pago</p>
                      <p className="text-gray-900 font-semibold flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(payment.date).toLocaleDateString('es-ES')}
                      </p>
                      {payment.reference && (
                        <p className="text-gray-600 text-xs">Ref: {payment.reference}</p>
                      )}
                    </div>
                    
                    <div>
                      <p className="text-gray-500 font-medium">Importe</p>
                      <p className="text-2xl font-bold text-blue-600 flex items-center">
                        <DollarSign className="h-5 w-5 mr-1" />
                        €{payment.amount}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-2">
                  {payment.status === 'pending' && (
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
                      Confirmar
                    </button>
                  )}
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Ver Recibo
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                    Detalles
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Process Payment Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Procesar Pago</h2>
            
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
                  Importe (€)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Método de Pago
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Seleccionar método</option>
                  <option value="cash">Efectivo</option>
                  <option value="card">Tarjeta de Crédito/Débito</option>
                  <option value="transfer">Transferencia Bancaria</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Referencia (opcional)
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Número de referencia"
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
                  Procesar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Methods Summary */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen por Método de Pago</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(methodLabels).map(([method, label]) => {
            const methodPayments = payments.filter(p => p.method === method && p.status === 'completed');
            const total = methodPayments.reduce((sum, p) => sum + p.amount, 0);
            const count = methodPayments.length;
            
            return (
              <div key={method} className={`p-4 rounded-lg ${methodColors[method as keyof typeof methodColors]}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-2xl font-bold">€{total}</p>
                    <p className="text-sm opacity-75">{count} transacciones</p>
                  </div>
                  <CreditCard className="h-8 w-8" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Payments;