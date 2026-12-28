CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 8 AND 20),
  city text NOT NULL CHECK (char_length(city) BETWEEN 2 AND 80),
  door_count integer NOT NULL DEFAULT 1 CHECK (door_count BETWEEN 1 AND 10000),
  finish text CHECK (char_length(finish) <= 100),
  notes text CHECK (char_length(notes) <= 1000)
);
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
GRANT INSERT ON public.quote_requests TO anon, authenticated;
GRANT ALL ON public.quote_requests TO service_role;
CREATE POLICY "Anyone can submit a quote request" ON public.quote_requests FOR INSERT TO anon, authenticated WITH CHECK (true);