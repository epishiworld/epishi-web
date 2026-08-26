'use server'

import { supabase } from '@/lib/supabase'
import { Trip } from '@/lib/types'

export async function getTrips() {
  const { data, error } = await supabase
    .from('trips')
    .select('*')
    .order('sort_order')

  if (error) {
    console.error('Error fetching trips:', error)
    return []
  }

  return data as Trip[]
}

export async function getTripById(id: string) {
  const { data, error } = await supabase
    .from('trips')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching trip:', error)
    return null
  }

  return data as Trip
}

export async function updateTrip(id: string, updates: Partial<Trip>) {
  const { data, error } = await supabase
    .from('trips')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating trip:', error)
    throw error
  }

  return data as Trip
}

export async function getTripStats() {
  const { data, error } = await supabase
    .from('trip_stats')
    .select('*')
    .order('trip_id')

  if (error) {
    console.error('Error fetching trip stats:', error)
    return []
  }

  return data
}

export async function getDashboardOverview() {
  const { data, error } = await supabase
    .from('dashboard_overview')
    .select('*')
    .single()

  if (error) {
    console.error('Error fetching dashboard overview:', error)
    return null
  }

  return data
}
