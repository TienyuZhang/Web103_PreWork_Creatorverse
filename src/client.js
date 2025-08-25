import { createClient } from '@supabase/supabase-js';

const URL = 'https://cckfmhrlwgtupicykvgr.supabase.co';

const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNja2ZtaHJsd2d0dXBpY3lrdmdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYwNzE3MjEsImV4cCI6MjA3MTY0NzcyMX0.gJIemei3FvEZEFiMHD9GKzYSENTK_hTnJafFyuWHb68';

export const supabase = createClient(URL, API_KEY);
