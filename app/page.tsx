import { getTrips, getDashboardOverview, getTripStats } from '@/app/actions/trips'
import { DashboardKPIs } from '@/components/dashboard-kpis'
import { TripsGrid } from '@/components/trips-grid'

export default async function Dashboard() {
  const [trips, overview, tripStats] = await Promise.all([
    getTrips(),
    getDashboardOverview(),
    getTripStats(),
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">EPISHI WORLD</h1>
          <p className="text-lg text-gray-600">Centro de operaciones 2027</p>
        </div>

        {/* KPIs */}
        {overview && (
          <DashboardKPIs
            totalTrips={overview.total_trips}
            tripsSelling={overview.trips_selling}
            tripsSoldOut={overview.trips_sold_out}
            totalPaxConfirmed={overview.total_pax_confirmed}
            totalFoc={overview.total_foc}
            totalRevenue={overview.total_revenue}
            projectedMarkup={overview.projected_markup}
          />
        )}

        {/* Trips Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Viajes 2027</h2>
              <p className="text-gray-600 mt-1">Total: {trips.length} destinos</p>
            </div>
          </div>

          {trips.length > 0 ? (
            <TripsGrid trips={trips} tripStats={tripStats} />
          ) : (
            <div className="bg-white rounded-lg p-8 text-center">
              <p className="text-gray-500">No hay viajes cargados aún.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>EPISHI WORLD © 2027 | Internal Operations Dashboard</p>
        </div>
      </div>
    </div>
  )
}
