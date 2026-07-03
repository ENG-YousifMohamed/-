// src/lib/products.ts
import { supabase } from './utils';

export async function getFeaturedProducts() {
  try {
    console.log('🔍 Fetching products from Supabase...');
    console.log('🔍 Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log('🔍 Supabase Key:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ موجود' : '❌ غير موجود');
    
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .limit(8);

    if (error) {
      console.error('❌ Supabase Error Details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return [];
    }

    console.log('✅ Products fetched successfully:', data);
    return data || [];
  } catch (error) {
    console.error('❌ Catch Error:', error);
    return [];
  }
}