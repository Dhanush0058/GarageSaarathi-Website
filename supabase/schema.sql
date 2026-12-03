-- ============================================================================
-- Z9 Automotive - Supabase PostgreSQL Schema with Row-Level Security (RLS)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Workshops (multi-branch support)
CREATE TABLE IF NOT EXISTS public.workshops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  branch_code TEXT NOT NULL DEFAULT 'MAIN',
  gstin TEXT,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  workshop_type TEXT NOT NULL DEFAULT 'Car Garage',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Customers
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_id UUID NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  birthday DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Vehicles
CREATE TABLE IF NOT EXISTS public.vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_id UUID NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
  registration_number TEXT NOT NULL,
  make_model TEXT NOT NULL,
  fuel_type TEXT NOT NULL DEFAULT 'Petrol',
  odometer_km INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Digital Job Cards
CREATE TABLE IF NOT EXISTS public.job_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_id UUID NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  vehicle_id UUID REFERENCES public.vehicles(id) ON DELETE SET NULL,
  job_number TEXT NOT NULL,
  vehicle_reg TEXT NOT NULL,
  vehicle_model TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  service_type TEXT NOT NULL,
  mechanic_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Queued' CHECK (status IN ('Queued', 'In Progress', 'Quality Check', 'Ready', 'Delivered')),
  estimated_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Inventory & Spare Parts
CREATE TABLE IF NOT EXISTS public.inventory_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_id UUID NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  sku TEXT NOT NULL,
  part_name TEXT NOT NULL,
  category TEXT NOT NULL,
  stock_qty INTEGER NOT NULL DEFAULT 0,
  min_stock_alert INTEGER NOT NULL DEFAULT 5,
  unit_price NUMERIC(10, 2) NOT NULL DEFAULT 0,
  gst_rate NUMERIC(5, 2) NOT NULL DEFAULT 18.00,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. GST Invoices
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workshop_id UUID NOT NULL REFERENCES public.workshops(id) ON DELETE CASCADE,
  job_card_id UUID REFERENCES public.job_cards(id) ON DELETE SET NULL,
  invoice_number TEXT NOT NULL,
  subtotal NUMERIC(12, 2) NOT NULL DEFAULT 0,
  gst_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
  total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
  payment_status TEXT NOT NULL DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Partial', 'Paid')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Free Trial / Demo Leads (public insert via validated API route)
CREATE TABLE IF NOT EXISTS public.trial_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  garage_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  workshop_type TEXT NOT NULL,
  city TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row-Level Security on ALL tables
ALTER TABLE public.workshops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trial_leads ENABLE ROW LEVEL SECURITY;

-- Policies: Owners can only access their own workshop data
CREATE POLICY "workshops_owner_all" ON public.workshops
  FOR ALL USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "customers_workshop_owner" ON public.customers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.workshops w WHERE w.id = workshop_id AND w.owner_id = auth.uid())
  );

CREATE POLICY "vehicles_workshop_owner" ON public.vehicles
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.workshops w WHERE w.id = workshop_id AND w.owner_id = auth.uid())
  );

CREATE POLICY "job_cards_workshop_owner" ON public.job_cards
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.workshops w WHERE w.id = workshop_id AND w.owner_id = auth.uid())
  );

CREATE POLICY "inventory_workshop_owner" ON public.inventory_items
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.workshops w WHERE w.id = workshop_id AND w.owner_id = auth.uid())
  );

CREATE POLICY "invoices_workshop_owner" ON public.invoices
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.workshops w WHERE w.id = workshop_id AND w.owner_id = auth.uid())
  );

-- Trial leads: allow anonymous insert, restrict reads to authenticated admins/service role
CREATE POLICY "trial_leads_insert_only" ON public.trial_leads
  FOR INSERT WITH CHECK (true);
