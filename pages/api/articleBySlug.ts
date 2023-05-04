// pages/api/singleArticle.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '../../lib/supabase';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;

  if (!slug) {
    return res.status(400).json({ error: 'Slug is required' });
  }

  const { data, error } = await supabase
    .from('Articles')
    .select('*')
    .eq('slug', slug)
    .single();
    
    console.log(`Single article: ${data}`)

  if (error) {
    return res.status(500).json(`singleArticle.ts: ${ {error: error.message} }`);
  }

  return res.status(200).json(data);
}