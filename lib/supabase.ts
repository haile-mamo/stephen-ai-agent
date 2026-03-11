import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fapvavyrxeshhrmullpk.supabase.co'
const supabaseAnonKey = 'sb_publishable_UYbncq0866fZi23qcRVtUw_WBdnwqw-'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)