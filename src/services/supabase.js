import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qhyhifqymoapwznqcymm.supabase.co";
const supabaseKey = "sb_publishable_o4X4aNGv0i0kpUivxRaJkA_Ulxt8w6h";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);




