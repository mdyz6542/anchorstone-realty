import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Listing = {
  id: string
  created_at: string
  title: string
  description: string
  price: number
  address: string
  city: string
  state: string
  bedrooms: number
  bathrooms: number
  square_feet: number
  image_url: string | null
  status: 'available' | 'pending' | 'sold'
}
