-- =============================================
-- Admin Appointment Management System Migration
-- =============================================

-- 1. Add status column to bookings
ALTER TABLE public.bookings 
ADD COLUMN status TEXT NOT NULL DEFAULT 'confirmed' 
CHECK (status IN ('confirmed', 'cancelled', 'pending'));

-- 2. Allow authenticated users to update bookings (admin)
CREATE POLICY "Authenticated users can update bookings"
ON public.bookings
FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- 3. Allow authenticated users to delete bookings (admin)
CREATE POLICY "Authenticated users can delete bookings"
ON public.bookings
FOR DELETE
USING (auth.role() = 'authenticated');

-- =============================================
-- Blocked Slots Table
-- =============================================
CREATE TABLE public.blocked_slots (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  block_date DATE NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  reason TEXT,
  is_full_day BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.blocked_slots ENABLE ROW LEVEL SECURITY;

-- Anyone can view blocked slots (for availability checking)
CREATE POLICY "Anyone can view blocked slots"
ON public.blocked_slots
FOR SELECT
USING (true);

-- Only authenticated users can insert blocked slots
CREATE POLICY "Authenticated users can insert blocked slots"
ON public.blocked_slots
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users can update blocked slots
CREATE POLICY "Authenticated users can update blocked slots"
ON public.blocked_slots
FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users can delete blocked slots
CREATE POLICY "Authenticated users can delete blocked slots"
ON public.blocked_slots
FOR DELETE
USING (auth.role() = 'authenticated');

-- =============================================
-- Working Hours Table
-- =============================================
CREATE TABLE public.working_hours (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(day_of_week)
);

ALTER TABLE public.working_hours ENABLE ROW LEVEL SECURITY;

-- Anyone can view working hours (for availability checking)
CREATE POLICY "Anyone can view working hours"
ON public.working_hours
FOR SELECT
USING (true);

-- Only authenticated users can insert working hours
CREATE POLICY "Authenticated users can insert working hours"
ON public.working_hours
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users can update working hours
CREATE POLICY "Authenticated users can update working hours"
ON public.working_hours
FOR UPDATE
USING (auth.role() = 'authenticated')
WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users can delete working hours
CREATE POLICY "Authenticated users can delete working hours"
ON public.working_hours
FOR DELETE
USING (auth.role() = 'authenticated');

-- =============================================
-- Seed Working Hours (Default Schedule)
-- =============================================
-- 0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday
INSERT INTO public.working_hours (day_of_week, start_time, end_time, is_active) VALUES
  (0, '09:00', '21:00', true),   -- Sunday
  (1, '09:00', '21:00', true),   -- Monday
  (2, '09:00', '21:00', true),   -- Tuesday
  (3, '09:00', '21:00', true),   -- Wednesday
  (4, '09:00', '21:00', true),   -- Thursday
  (5, '09:00', '14:00', true),   -- Friday
  (6, '09:00', '14:00', false);  -- Saturday (off)
