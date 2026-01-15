-- Create the services table
CREATE TABLE public.services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  -- We include a theme column to control colors (primary, secondary, accent)
  -- Defaulting to 'primary' if not provided
  theme TEXT DEFAULT 'primary' CHECK (theme IN ('primary', 'secondary', 'accent'))
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read services (for the landing page)
CREATE POLICY "Allow public read access" 
ON public.services 
FOR SELECT 
TO anon, authenticated 
USING (true);

-- Policy: Only authenticated admins can modify (insert, update, delete)
-- (This serves your external dashboard if it connects via Supabase auth)
CREATE POLICY "Allow admin write access" 
ON public.services 
FOR ALL 
TO authenticated 
USING (true)
WITH CHECK (true);

-- Seed data (initial content matching your current design)
INSERT INTO public.services (title, category, description, image_url, theme)
VALUES 
  ('Bienestar Clínico', 'Clínico', 'Evaluaciones basadas en evidencia y manejo de salud crónica con un enfoque preventivo.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU16CmPu1rjlLa-3bEI9SCAK8pzB-BVB20OZSCvsuUF5El7LoTUPPMzHOYKkVxLZJgjr3DUrWCbhafnCT1cb7X9QLz9RgrNCMUjqQvkUYhiDJnqUVaD3QvE85Rt9MAYUudqc-hMrUY_ciwazy5sjO6pCECem374siY1rVrcadf1cmf-h_v83W0g4x3rL9R_C3gyzxawfNz1U-ujRbwTvWPbRbr3mvCn3hw8T-OTaKZRBzt-4smumx0zXaaojBDZ_GBNfdRercwP4w', 'primary'),
  ('Piel y Cuerpo', 'Estética', 'Tratamientos de rejuvenecimiento natural diseñados para realzar tu belleza natural y restaurar el resplandor.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRTPVmihi7R4SlgKt8VMfGHs7Ny2PJ1TJYBu6oBnS7_OfPslVcuVwLJ2yy5yFIuaHufhzLW4nUJKEn2Hb3hiAuwXt_UKUVGd5r20kToT00IV8OKMj5uPAc9N4HjSY0S5_FFmgDYw2P9BoLotskyMuEqe61TGfhpmjShwY3kaWNu2I_LI0ebPMIeOLMD1gQGTsiRLNMFF9Ae7zTx0Aq1HirrQGhFHrQHmAAlqFe5u5xNxUGUSQmdIAo432zSNPR7e-G8U45u8h-H-g', 'secondary'),
  ('Armonía Mental', 'Mentalidad', 'Apoyo especializado para el estrés, la ansiedad y coaching de rendimiento para alinear tu mente.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9yh5xBZlauocDQyFzhL1T-VxZte65keuJQ8ric38plsnIPiH-AvtTNpU7xhAP8FigMycnW2DoTA3lyLZBrvYjPWTRKVN3RL0-WsxgvlT8A60XtR4tRWQE0EwLIQF226oaAeGPnu2CuySbls85yEWJMugkvsFILmXgo4LDs-_WQyyNqwrShg5M_GSx-5CQr8mmnMuc8eotk4ar2N90MbZAnPJMyfihlWJWufjNAQ9AmzU9yeGEXCEdu4-ZHiCMhm4nClRzPGdHzjQ', 'accent'),
  ('Terapia Nutricional', 'Biohacking', 'Protocolos dietéticos personalizados que alimentan tu biología específica y objetivos de estilo de vida.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfD_FpTrViM_JWcTj8AsXl_3VFlnrBk4XtxXmlLQGdP9FDbq7QBAfC5Rs4HIIhBDSvP_xstJPbSUqTeGcL6h4_ITY7jJtF2nLbu6p_q_hm-EDVEquFCKAYcUHnKVAPWq8AlLQWoxnzXTczRzYyp8QZtsHEhGLyWzzkA-GYwSoLKtyHiNPwOn3tBiQ-dVSMOlPP0_L-DQ-uFn5bWP12dJ8sQC7AhRNN7qCWkQB6kCATK19GUD3rgCPEcUO7REBp7_MRauAA_ebIAMo', 'primary');
