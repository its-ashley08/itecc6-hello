import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mvjsvkzuoaflzpnrdiqt.supabase.co'
const supabaseKey = 'sb_publishable_Xw0ON8_ScF7hqdX6Lal_Pw_jnRp8Gde'

export const supabase = createClient(supabaseUrl, supabaseKey) 