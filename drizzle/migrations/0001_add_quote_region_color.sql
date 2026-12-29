ALTER TABLE public.quote_requests
  ADD COLUMN governorate text CHECK (char_length(governorate) <= 80),
  ADD COLUMN color text CHECK (char_length(color) <= 100);