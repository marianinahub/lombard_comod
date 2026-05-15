import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  "https://waaqewkanwiyaxekczjg.supabase.co";

const supabaseKey =
  "sb_publishable_jPTZzUrMiqTRRobWr3Pn-w_nb1rmhrh";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);