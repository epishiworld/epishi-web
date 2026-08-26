'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getTripById } from '@/app/actions/trips'
import { getPassengers, getPassengerPaymentStatus } from '@/app/actions/passengers'
import { getTripTasks, getTripChecklist } from '@/app/actions/tasks'
import { Trip, Passenger } from '@/lib/types'
import { EditableField } from '@/components/ui/editable-field'
import { updateTrip } from '@/app/actions/trips'

export default function TripDetail() {
  const params = useParams()
  const tripId = params.id as string
  const [trip, setTrip] = useState<Trip | null>(null)
  const [passengers, setPassengers] = useState<any[]>([])
  const [paymentStatus, setPaymentStatus] = useState<any[]>([])
  const [tasks, setTasks] = useState<any[]>([])
  const [checklist, setChecklist] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    async function loadData() {
      try {
        const [tripData, passengerData, paymentData, taskData, checklistData] = await Promise.all([
          getTripById(tripId),
          getPassengers(tripId),
          getPassengerPaymentStatus(tripId),
          getTripTasks(tripId),
          getTripChecklist(tripId),
        ])

        setTrip(tripData)
        setPassengers(passengerData)
        setPaymentStatus(paymentData)
        setTasks(taskData)
        setChecklist(checklistData)
      } catch (error) {
        console.error('Error loading trip data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [tripId])

  const handleSaveField = async (field: string, value: any) => {
    if (!trip) return

    try {
      await updateTrip(trip.id, { [field]: value })
      setTrip({ ...trip, [field]: value })
    } catch (error) {
      console.error('Error saving field:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <div className="text-gray-500">Cargando...</div>
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center">
        <div className="text-gray-500">Viaje no encontrado</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-orange-500 hover:text-orange-600 font-medium mb-4 inline-block">
            ← Volver
          </Link>
          <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-orange-500">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-900">
                  {trip.flag_emoji} {trip.name}
                </h1>
                <p className="text-lg text-gray-600 mt-2">{trip.country}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold px-3 py-1 bg-orange-100 text-orange-800 rounded-full">
                  {trip.status}
                </span>
              </div>
            </div>

            {/* Key Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-6 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-500 font-medium">FECHAS</p>
                <p className="mt-2 font-semibold text-gray-900">
                  {trip.date_start ? new Date(trip.date_start).toLocaleDateString('es-AR') : '—'}
                </p>
                {trip.date_end && (
                  <p className="text-sm text-gray-600">
                    hasta {new Date(trip.date_end).toLocaleDateString('es-AR')}
                  </p>
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">DURACIÓN</p>
                <p className="mt-2 font-semibold text-gray-900">{trip.duration_text || '—'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">LANZAMIENTO</p>
                <p className="mt-2 font-semibold text-gray-900">
                  {trip.launch_date ? new Date(trip.launch_date).toLocaleDateString('es-AR') : '—'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">PAX OBJETIVO</p>
                <p className="mt-2 font-semibold text-gray-900">{trip.pax_objective || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <div className="flex">
              {['overview', 'passengers', 'tasks', 'checklist'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 font-medium transition-colors ${
                    activeTab === tab
                      ? 'text-orange-500 border-b-2 border-orange-500'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab === 'overview' && 'Resumen'}
                  {tab === 'passengers' && `Pasajeros (${passengers.length})`}
                  {tab === 'tasks' && `Tareas (${tasks.length})`}
                  {tab === 'checklist' && `Checklist (${checklist.length})`}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Operador</label>
                    <EditableField
                      value={trip.operator}
                      onSave={(value) => handleSaveField('operator', value)}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Moneda</label>
                    <EditableField
                      value={trip.currency}
                      onSave={(value) => handleSaveField('currency', value)}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Costo por pax</label>
                    <EditableField
                      value={trip.cost_per_pax}
                      onSave={(value) => handleSaveField('cost_per_pax', value)}
                      type="number"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Precio de venta</label>
                    <EditableField
                      value={trip.price_per_pax}
                      onSave={(value) => handleSaveField('price_per_pax', value)}
                      type="number"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Aéreos</label>
                  <EditableField
                    value={trip.flights_text}
                    onSave={(value) => handleSaveField('flights_text', value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Itinerario</label>
                  <EditableField
                    value={trip.itinerary_text}
                    onSave={(value) => handleSaveField('itinerary_text', value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Terrestres</label>
                  <EditableField
                    value={trip.terrestres_text}
                    onSave={(value) => handleSaveField('terrestres_text', value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Notas</label>
                  <EditableField
                    value={trip.notes}
                    onSave={(value) => handleSaveField('notes', value)}
                    className="w-full"
                  />
                </div>
              </div>
            )}

            {/* Passengers Tab */}
            {activeTab === 'passengers' && (
              <div>
                <div className="mb-6">
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
                    + Agregar pasajero
                  </button>
                </div>

                {paymentStatus.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Nombre</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                          <th className="text-center py-3 px-4 font-semibold text-gray-700">FOC</th>
                          <th className="text-right py-3 px-4 font-semibold text-gray-700">Pagado</th>
                          <th className="text-center py-3 px-4 font-semibold text-gray-700">Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paymentStatus.map((pax) => (
                          <tr key={pax.passenger_id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 font-medium text-gray-900">{pax.name}</td>
                            <td className="py-3 px-4 text-gray-600">{pax.email || '—'}</td>
                            <td className="py-3 px-4 text-center">
                              {pax.is_foc ? (
                                <span className="text-xs font-semibold px-2 py-1 bg-orange-100 text-orange-800 rounded">FOC</span>
                              ) : (
                                <span className="text-gray-400">—</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-right font-semibold text-gray-900">
                              ${pax.total_paid.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span className={`text-xs font-semibold px-2 py-1 rounded ${
                                pax.payment_status === 'completo'
                                  ? 'bg-green-100 text-green-800'
                                  : pax.payment_status === 'parcial'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {pax.payment_status === 'completo' ? 'Pagado' : pax.payment_status === 'parcial' ? 'Parcial' : 'Pendiente'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No hay pasajeros registrados
                  </div>
                )}
              </div>
            )}

            {/* Tasks Tab */}
            {activeTab === 'tasks' && (
              <div>
                <div className="mb-6">
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
                    + Agregar tarea
                  </button>
                </div>

                {tasks.length > 0 ? (
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <div key={task.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{task.label}</p>
                            <p className="text-sm text-gray-600 mt-1">{task.category}</p>
                            {task.responsible && (
                              <p className="text-sm text-gray-600 mt-1">👤 {task.responsible}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${
                              task.status === 'completado'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {task.status}
                            </span>
                            {task.deadline && (
                              <p className="text-sm text-gray-600 mt-2">
                                📅 {new Date(task.deadline).toLocaleDateString('es-AR')}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No hay tareas registradas
                  </div>
                )}
              </div>
            )}

            {/* Checklist Tab */}
            {activeTab === 'checklist' && (
              <div>
                {checklist.length > 0 ? (
                  <div className="space-y-6">
                    {['producto', 'comercial', 'operacion'].map((category) => {
                      const items = checklist.filter(item => item.category === category)
                      return (
                        <div key={category}>
                          <h3 className="text-lg font-semibold text-gray-900 mb-4 uppercase">
                            {category === 'producto' && 'Producto'}
                            {category === 'comercial' && 'Comercial'}
                            {category === 'operacion' && 'Operación'}
                          </h3>
                          <div className="space-y-2">
                            {items.map((item) => (
                              <label key={item.id} className="flex items-center p-3 hover:bg-gray-50 rounded cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={item.completed}
                                  onChange={() => {}}
                                  className="w-5 h-5 rounded border-gray-300"
                                />
                                <span className={`ml-3 ${item.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                  {item.label}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No hay checklist items
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
