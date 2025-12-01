import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Cria cliente apenas se as credenciais estiverem disponíveis
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export type Profile = {
  id: string
  user_id: string
  name: string | null
  age: number | null
  weight: number | null
  height: number | null
  goal: string | null
  daily_calories_target: number
  daily_protein_target: number
  daily_carbs_target: number
  daily_fat_target: number
  created_at: string
  updated_at: string
}

export type Meal = {
  id: string
  user_id: string
  image_url: string
  food_name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  analysis: string | null
  timestamp: string
  created_at: string
}

export type UserBadge = {
  id: string
  user_id: string
  badge_type: string
  earned_at: string
}
