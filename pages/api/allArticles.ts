// pages/api/allArticles.ts
import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '../../lib/supabase';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { data, error } = await supabase
    .from('Articles')
    .select('*')
  console.log(`All articles: ${data}`)

  if (error) {
    return res.status(500).json(`allArticles.ts: ${ { error: error.message }}`);
  }
  

  return res.status(200).json(data);
}
