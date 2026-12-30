
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://creafhpazvkgvllceliu.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_2Ra43TX0LjZRgLt3i6aStQ_S95GXfDH";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
