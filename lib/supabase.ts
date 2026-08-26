import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseKey, {
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
})

export type Database = {
  public: {
    Tables: {
      trips: {
        Row: {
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
      }
      passengers: {
        Row: {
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
      }
      payments: {
        Row: {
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
      }
      tasks: {
        Row: {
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
      }
      checklist_items: {
        Row: {
          id: string
          trip_id: string
          category: string
          label: string
          sort_order: number
          completed: boolean
          created_at: string
          updated_at: string
        }
      }
    }
  }
}
