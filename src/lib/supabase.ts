import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://qpzwolehvanwdxziqofh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_9fazzM5VAitjKUP_JLtdZg_VwAp5zfF';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
