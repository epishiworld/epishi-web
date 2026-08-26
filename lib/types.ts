export type Trip = {
  id: string
  slug: string
  name: string
  flag_emoji: string | null
  country: string | null
  status: string
  date_start: string | null
  date_end: string | null
  duration_text: string | null
  launch_date: string | null
  pax_objective: number
  cost_per_pax: number | null
  price_per_pax: number | null
  currency: string
  operator: string | null
  flights_text: string | null
  itinerary_text: string | null
  terrestres_text: string | null
  sort_order: number | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type Passenger = {
  id: string
  trip_id: string
  name: string
  last_name: string | null
  origin: string | null
  email: string | null
  phone: string | null
  status: string
  is_foc: boolean
  notes: string | null
  created_at: string
  updated_at: string
}

export type Payment = {
  id: string
  passenger_id: string
  amount: number
  currency: string
  method: string | null
  payment_date: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export type Task = {
  id: string
  trip_id: string
  category: string | null
  label: string | null
  responsible: string | null
  deadline: string | null
  status: string
  notes: string | null
  created_at: string
  updated_at: string
}

export type ChecklistItem = {
  id: string
  trip_id: string
  category: string
  label: string
  sort_order: number
  completed: boolean
  created_at: string
  updated_at: string
}

export type TripStats = {
  trip_id: string
  name: string
  pax_objective: number
  pax_confirmados: number
  foc_count: number
  total_pax_pagos: number
  total_viajeros: number
  total_cobrado: number
}

export type DashboardOverview = {
  total_trips: number
  trips_selling: number
  trips_sold_out: number
  total_pax_confirmed: number
  total_foc: number
  total_revenue: number
  projected_markup: number
}
