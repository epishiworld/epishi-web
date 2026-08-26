'use server'

import { supabase } from '@/lib/supabase'
import { Task, ChecklistItem } from '@/lib/types'

export async function getTripTasks(tripId: string) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('trip_id', tripId)
    .order('deadline', { ascending: true, nullsFirst: true })

  if (error) {
    console.error('Error fetching tasks:', error)
    return []
  }

  return data as Task[]
}

export async function createTask(tripId: string, task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('tasks')
    .insert([{ ...task, trip_id: tripId }])
    .select()
    .single()

  if (error) {
    console.error('Error creating task:', error)
    throw error
  }

  return data as Task
}

export async function updateTask(id: string, updates: Partial<Task>) {
  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating task:', error)
    throw error
  }

  return data as Task
}

export async function deleteTask(id: string) {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)

  if (error) {
    console.error('Error deleting task:', error)
    throw error
  }
}

export async function getTripChecklist(tripId: string) {
  const { data, error } = await supabase
    .from('checklist_items')
    .select('*')
    .eq('trip_id', tripId)
    .order('category')
    .order('sort_order')

  if (error) {
    console.error('Error fetching checklist:', error)
    return []
  }

  return data as ChecklistItem[]
}

export async function updateChecklistItem(id: string, completed: boolean) {
  const { data, error } = await supabase
    .from('checklist_items')
    .update({ completed })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating checklist item:', error)
    throw error
  }

  return data as ChecklistItem
}
