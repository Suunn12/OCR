import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState } from "react-native";
import 'react-native-url-polyfill';

const supabaseUrl = "https://lpmcgrqyaxuzdurgpgdb.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxwbWNncnF5YXh1emR1cmdwZ2RiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM1NTY2MjYsImV4cCI6MjEwOTEzMjYyNn0.41sb5dwU7N69pZVjgDvvF0NNqq1Ezc7PI9XkRNoTc3U";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth:{
    storage:AsyncStorage,
    autoRefreshToken:true,
    persistSession:true,
    detectSessionInUrl:false
  },
});

AppState.addEventListener('change', (state) => {
  if (state === "active"){
    supabase.auth.startAutoRefresh();
  } else {
    supabase.auth.stopAutoRefresh();
  }
});