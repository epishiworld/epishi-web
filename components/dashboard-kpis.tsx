interface DashboardKPIsProps {
  totalTrips: number
  tripsSelling: number
  tripsSoldOut: number
  totalPaxConfirmed: number
  totalFoc: number
  totalRevenue: number
  projectedMarkup: number
}

export function DashboardKPIs({
  totalTrips,
  tripsSelling,
  tripsSoldOut,
  totalPaxConfirmed,
  totalFoc,
  totalRevenue,
  projectedMarkup,
}: DashboardKPIsProps) {
  const kpis = [
    { label: 'Viajes totales', value: totalTrips, color: 'from-blue-500 to-blue-600' },
    { label: 'En venta', value: tripsSelling, color: 'from-green-500 to-green-600' },
    { label: 'Sold out', value: tripsSoldOut, color: 'from-red-500 to-red-600' },
    { label: 'Pax confirmados', value: totalPaxConfirmed, color: 'from-purple-500 to-purple-600' },
    { label: 'FOC', value: totalFoc, color: 'from-orange-500 to-orange-600' },
    { label: 'Ingreso total', value: `$${totalRevenue.toLocaleString()}`, color: 'from-emerald-500 to-emerald-600', isText: true },
    { label: 'Markup proyectado', value: `$${projectedMarkup.toLocaleString()}`, color: 'from-amber-500 to-amber-600', isText: true },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4 mb-8">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className={`bg-gradient-to-br ${kpi.color} p-6 rounded-lg text-white shadow-md hover:shadow-lg transition-shadow`}
        >
          <p className="text-sm font-medium opacity-90">{kpi.label}</p>
          <p className="text-3xl font-bold mt-2">
            {kpi.isText ? kpi.value : <span>{kpi.value}</span>}
          </p>
        </div>
      ))}
    </div>
  )
}
