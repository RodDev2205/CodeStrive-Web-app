import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kimeeisrrxelwmssscip.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtpbWVlaXNycnhlbHdtc3NzY2lwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQzMzYzMjksImV4cCI6MjA4OTkxMjMyOX0.zrLtZjlA1sC2vQ5czpnTr2Dum8OjsJfW8hSn8n1jSFI";

export const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;