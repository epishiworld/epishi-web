'use server'

import { supabase } from '@/lib/supabase'
import { Passenger } from '@/lib/types'

export async function getPassengers(tripId: string) {
  const { data, error } = await supabase
    .from('passengers')
    .select('*')
    .eq('trip_id', tripId)
    .order('name')

  if (error) {
    console.error('Error fetching passengers:', error)
    return []
  }

  return data as Passenger[]
}

export async function createPassenger(tripId: string, passenger: Omit<Passenger, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('passengers')
    .insert([{ ...passenger, trip_id: tripId }])
    .select()
    .single()

  if (error) {
    console.error('Error creating passenger:', error)
    throw error
  }

  return data as Passenger
}

export async function updatePassenger(id: string, updates: Partial<Passenger>) {
  const { data, error } = await supabase
    .from('passengers')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating passenger:', error)
    throw error
  }

  return data as Passenger
}

export async function deletePassenger(id: string) {
  const { error } = await supabase
    .from('passengers')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting passenger:', error)
    throw error
  }
}

export async function getPassengerPaymentStatus(tripId: string) {
  const { data, error } = await supabase
    .from('passenger_payment_status')
    .select('*')
    .eq('trip_id', tripId)
    .order('name')

  if (error) {
    console.error('Error fetching payment status:', error)
    return []
  }

  return data
}
