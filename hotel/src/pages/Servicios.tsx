import React, { useState } from 'react';
import { Plus, Edit, Utensils, Waves, Car, Shirt, Music } from 'lucide-react';
import { services } from '../utils/data';

const Services: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showForm, setShowForm] = useState(false);

  const categories = [
    { value: 'all', label: 'Todos', icon: null },
    { value: 'food', label: 'Gastronomía', icon: Utensils },
    { value: 'spa', label: 'Spa & Bienestar', icon: Waves },
    { value: 'transport', label: 'Transporte', icon: Car },
    { value: 'laundry', label: 'Lavandería', icon: Shirt },
    { value: 'entertainment', label: 'Entretenimiento', icon: Music }
  ];

  const categoryColors = {
    food: 'bg-orange-100 text-orange-800',
    spa: 'bg-blue-100 text-blue-800',
    transport: 'bg-green-100 text-green-800',
    laundry: 'bg-purple-100 text-purple-800',
    entertainment: 'bg-pink-100 text-pink-800'
  };

  const categoryLabels = {
    food: 'Gastronomía',
    spa: 'Spa & Bienestar',
    transport: 'Transporte',
    laundry: 'Lavandería',
    entertainment: 'Entretenimiento'
  };

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, any> = {
      food: Utensils,
      spa: Waves,
      transport: Car,
      laundry: Shirt,
      entertainment: Music
    };
    const IconComponent = icons[category];
    return IconComponent ? <IconComponent className="h-5 w-5" /> : null;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Servicios del Hotel</h1>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Servicio
        </button>
      </div>

      {/* Categories Filter */}
      <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center ${
                  selectedCategory === category.value
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {IconComponent && <IconComponent className="h-4 w-4 mr-2" />}
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(service => (
          <div key={service.id} className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${categoryColors[service.category]}`}>
                  {getCategoryIcon(service.category)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                  <span className="text-xs text-gray-500 capitalize">
                    {categoryLabels[service.category]}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-blue-600">€{service.price}</p>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4">{service.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  service.available ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="text-sm text-gray-600">
                  {service.available ? 'Disponible' : 'No disponible'}
                </span>
              </div>
              
              <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                <Edit className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Solicitar Servicio
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Service Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Nuevo Servicio</h2>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del Servicio
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Masaje Relajante"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoría
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Seleccionar categoría</option>
                  <option value="food">Gastronomía</option>
                  <option value="spa">Spa & Bienestar</option>
                  <option value="transport">Transporte</option>
                  <option value="laundry">Lavandería</option>
                  <option value="entertainment">Entretenimiento</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Precio (€)
                </label>
                <input
                  type="number"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Describe el servicio..."
                ></textarea>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="available"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="available" className="ml-2 text-sm text-gray-700">
                  Servicio disponible
                </label>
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
                  Crear Servicio
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Servicios</p>
              <p className="text-2xl font-bold text-gray-900">{services.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Utensils className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Servicios Activos</p>
              <p className="text-2xl font-bold text-green-600">
                {services.filter(s => s.available).length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Waves className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Precio Promedio</p>
              <p className="text-2xl font-bold text-yellow-600">
                €{Math.round(services.reduce((sum, s) => sum + s.price, 0) / services.length)}
              </p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Car className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;