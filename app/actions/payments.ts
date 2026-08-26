'use server'

import { supabase } from '@/lib/supabase'
import { Payment } from '@/lib/types'

export async function getPassengerPayments(passengerId: string) {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('passenger_id', passengerId)
    .order('payment_date', { ascending: false })

  if (error) {
    console.error('Error fetching payments:', error)
    return []
  }

  return data as Payment[]
}

export async function createPayment(passengerId: string, payment: Omit<Payment, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('payments')
    .insert([{ ...payment, passenger_id: passengerId }])
    .select()
    .single()

  if (error) {
    console.error('Error creating payment:', error)
    throw error
  }

  return data as Payment
}

export async function updatePayment(id: string, updates: Partial<Payment>) {
  const { data, error } = await supabase
    .from('payments')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating payment:', error)
    throw error
  }

  return data as Payment
}

export async function deletePayment(id: string) {
  const { error } = await supabase
    .from('payments')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting payment:', error)
    throw error
  }
}
