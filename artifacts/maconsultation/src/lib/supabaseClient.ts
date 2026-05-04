import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://yqeoedxazbdrvplbensb.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlxZW9lZHhhemJkcnZwbGJlbnNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4OTM3MDYsImV4cCI6MjA5MzQ2OTcwNn0.AlfwU8AmtW9Z-6Jn3tPP6WkkQOudG_EtJRgTXEGkNNI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
