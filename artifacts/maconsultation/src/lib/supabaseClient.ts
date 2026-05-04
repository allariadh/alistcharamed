import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://yqeoedxazbdrvplbensb.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxZW9lZHhhemJkcnZwbGJlbnNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTQ3ODIzNTMsImV4cCI6MjAzMDM1ODMwM30.AlfwU8AmtW9Z-6Jn3tPP6wkkQOudG_ETjRgTXEGkNNI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
