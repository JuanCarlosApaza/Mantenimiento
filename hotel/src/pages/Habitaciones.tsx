import React, { useState } from 'react';
import {  Users, Wifi, Tv, Wind, Bath, Coffee, Eye } from 'lucide-react';
import { rooms } from '../utils/data';
import type { Room } from '../types';

const Rooms: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const roomTypes = [
    { value: 'all', label: 'Todas' },
    { value: 'single', label: 'Individual' },
    { value: 'double', label: 'Doble' },
    { value: 'matrimonial', label: 'Matrimonial' },
    { value: 'suite', label: 'Suite' },
    { value: 'family', label: 'Familiar' }
  ];

  const statusColors = {
    available: 'bg-green-100 text-green-800',
    occupied: 'bg-red-100 text-red-800',
    maintenance: 'bg-yellow-100 text-yellow-800',
    reserved: 'bg-blue-100 text-blue-800'
  };

  const statusLabels = {
    available: 'Disponible',
    occupied: 'Ocupada',
    maintenance: 'Mantenimiento',
    reserved: 'Reservada'
  };

  const typeLabels = {
    single: 'Individual',
    double: 'Doble',
    matrimonial: 'Matrimonial',
    suite: 'Suite',
    family: 'Familiar'
  };

  const filteredRooms = selectedType === 'all' 
    ? rooms 
    : rooms.filter(room => room.type === selectedType);

  const getAmenityIcon = (amenity: string) => {
    const icons: Record<string, any> = {
      'WiFi': Wifi,
      'TV': Tv,
      'Aire Acondicionado': Wind,
      'Baño Privado': Bath,
      'Minibar': Coffee
    };
    return icons[amenity] || Coffee;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Habitaciones</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Agregar Habitación
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <div className="flex flex-wrap gap-2">
          {roomTypes.map(type => (
            <button
              key={type.value}
              onClick={() => setSelectedType(type.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedType === type.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map(room => (
          <div key={room.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative">
              <img 
                src={room.image} 
                alt={`Habitación ${room.number}`}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-3 right-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[room.status]}`}>
                  {statusLabels[room.status]}
                </span>
              </div>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                <span className="text-sm font-bold text-gray-900">#{room.number}</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 capitalize">
                    {typeLabels[room.type]}
                  </h3>
                  <p className="text-gray-600 text-sm">{room.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600">€{room.price}</p>
                  <p className="text-xs text-gray-500">por noche</p>
                </div>
              </div>

              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Users className="h-4 w-4 mr-1" />
                <span>Hasta {room.capacity} huéspedes</span>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {room.amenities.slice(0, 4).map((amenity, index) => {
                  const IconComponent = getAmenityIcon(amenity);
                  return (
                    <div key={index} className="flex items-center text-xs text-gray-600">
                      <IconComponent className="h-3 w-3 mr-1" />
                      <span className="truncate">{amenity}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex space-x-2">
                <button 
                  onClick={() => setSelectedRoom(room)}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Ver Detalles
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                  Editar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Room Detail Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img 
                src={selectedRoom.image} 
                alt={`Habitación ${selectedRoom.number}`}
                className="w-full h-64 object-cover"
              />
              <button 
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Habitación #{selectedRoom.number}
                  </h2>
                  <p className="text-lg text-blue-600 capitalize font-semibold">
                    {typeLabels[selectedRoom.type]}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-600">€{selectedRoom.price}</p>
                  <p className="text-sm text-gray-500">por noche</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4">{selectedRoom.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2" />
                  <span>Capacidad: {selectedRoom.capacity} huéspedes</span>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[selectedRoom.status]}`}>
                    {statusLabels[selectedRoom.status]}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Servicios y Comodidades</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedRoom.amenities.map((amenity, index) => {
                    const IconComponent = getAmenityIcon(amenity);
                    return (
                      <div key={index} className="flex items-center text-gray-600">
                        <IconComponent className="h-4 w-4 mr-2" />
                        <span>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex space-x-3 mt-6">
                <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Hacer Reserva
                </button>
                <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Editar Habitación
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rooms;