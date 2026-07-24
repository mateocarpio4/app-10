import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'


export const supabase = createClient(
    'https://jcgcjqoxilbyczkynhca.supabase.co', 
    'sb_publishable_jTQWTkprAaFxCFc_bt8R9w_o8eYUzlO',
    {
        auth: {
            storage: AsyncStorage,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: false,
        },
    }
)