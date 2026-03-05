import { supabase } from '../lib/supabase';

export async function getProducts(category = null) {
  let query = supabase.from('products').select('*');
  if (category) query = query.eq('category', category);
  const { data, error } = await query;
  if (error) { console.error(error); return []; }
  return data;
}

export async function getProductById(id) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sold', { ascending: false })
    .limit(6);
  if (error) { console.error(error); return []; }
  return data;
}

export async function getFlashSaleProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .not('old_price', 'is', null)
    .order('created_at', { ascending: false })
    .limit(5);
  if (error) { console.error(error); return []; }
  return data;
}

export async function saveOrder(order) {
  const { data, error } = await supabase
    .from('orders')
    .insert([order])
    .select()
    .single();
  if (error) { console.error(error); return null; }
  return data;
}

export const formatPrice = (price) =>
  price?.toLocaleString('fr-FR') + ' FCFA';

export const categories = [
  { id: 'meubles',    label: 'Meubles',    emoji: '🛋️', color: '#E8F5E9', count: 142 },
  { id: 'vetements',  label: 'Vêtements',  emoji: '👗', color: '#FFF8E1', count: 318 },
  { id: 'chaussures', label: 'Chaussures', emoji: '👟', color: '#FCE4EC', count: 205 },
  { id: 'montres',    label: 'Montres',    emoji: '⌚', color: '#E3F2FD', count: 89  },
  { id: 'deco',       label: 'Décoration', emoji: '🪴', color: '#F3E5F5', count: 67  },
];
