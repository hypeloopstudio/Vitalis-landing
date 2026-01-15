-- Create the leads table
CREATE TABLE public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  service TEXT NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone (anon) to insert leads
CREATE POLICY "Allow public to insert leads" 
ON public.leads 
FOR INSERT 
TO anon 
WITH CHECK (true);

-- Create policy to allow only authenticated users (admins) to view leads
-- Assuming you will use Supabase Auth for an admin dashboard later
CREATE POLICY "Allow authenticated to view leads" 
ON public.leads 
FOR SELECT 
TO authenticated 
USING (true);

-- Optional: Comments for clarity
COMMENT ON TABLE public.leads IS 'Stores leads submitted from the landing page contact form.';
