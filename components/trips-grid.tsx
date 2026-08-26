'use client'

import Link from 'next/link'
import { Trip } from '@/lib/types'

interface TripsGridProps {
  trips: Trip[]
  tripStats: any[]
}

const statusLabels: Record<string, { label: string; color: string }> = {
  en_venta: { label: 'En venta', color: 'bg-green-100 text-green-800' },
  sold_out: { label: 'Sold out', color: 'bg-red-100 text-red-800' },
  planificacion: { label: 'Planificación', color: 'bg-yellow-100 text-yellow-800' },
}

export function TripsGrid({ trips, tripStats }: TripsGridProps) {
  const getStats = (tripId: string) => {
    return tripStats.find(s => s.trip_id === tripId)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {trips.map((trip) => {
        const stats = getStats(trip.id)
        const status = statusLabels[trip.status] || { label: trip.status, color: 'bg-gray-100 text-gray-800' }

        return (
          <Link key={trip.id} href={`/trips/${trip.id}`}>
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all hover:scale-105 cursor-pointer p-6 border-l-4 border-orange-500">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{trip.flag_emoji} {trip.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{trip.country}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                  {status.label}
                </span>
              </div>

              <div className="space-y-2 text-sm mb-4">
                {trip.date_start && (
                  <p className="text-gray-600">
                    📅 {new Date(trip.date_start).toLocaleDateString('es-AR')}
                    {trip.date_end && ` - ${new Date(trip.date_end).toLocaleDateString('es-AR')}`}
                  </p>
                )}
                {trip.duration_text && <p className="text-gray-600">⏱️ {trip.duration_text}</p>}
              </div>

              {stats && (
                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Confirmados</p>
                    <p className="text-lg font-bold text-green-600">{stats.pax_confirmados}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">FOC</p>
                    <p className="text-lg font-bold text-orange-600">{stats.foc_count}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="text-lg font-bold text-blue-600">{stats.total_viajeros}</p>
                  </div>
                </div>
              )}

              {stats && stats.total_cobrado > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Cobrado</p>
                  <p className="text-lg font-bold text-emerald-600">${stats.total_cobrado.toLocaleString()}</p>
                </div>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}
