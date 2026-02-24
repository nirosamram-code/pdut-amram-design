-- Create bookings table to store appointments
CREATE TABLE public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  treatment TEXT NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view bookings (for checking availability)
CREATE POLICY "Anyone can view bookings for availability" 
ON public.bookings 
FOR SELECT 
USING (true);

-- Allow anyone to insert bookings (public booking form)
CREATE POLICY "Anyone can create bookings" 
ON public.bookings 
FOR INSERT 
WITH CHECK (true);

-- Create unique constraint to prevent double bookings
CREATE UNIQUE INDEX idx_bookings_date_time ON public.bookings(booking_date, booking_time);