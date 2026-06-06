-- Fix Security Vulnerabilities
-- Addresses: RLS bypass, SECURITY DEFINER exposure, mutable search_path

-- 1. Fix Function Search Path Mutability
-- Update update_updated_at_column function to specify search_path
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 2. Fix register_lead Function
-- Change from SECURITY DEFINER to SECURITY INVOKER to prevent privilege escalation
-- Add proper search_path specification
DROP FUNCTION IF EXISTS public.register_lead(character varying, character varying, character varying, character varying, text);

CREATE FUNCTION public.register_lead(
  p_name character varying,
  p_email character varying,
  p_phone character varying,
  p_service character varying,
  p_message text
)
RETURNS TABLE (success boolean, message text)
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $$
DECLARE
  v_lead_id uuid;
BEGIN
  -- Validate inputs
  IF p_name IS NULL OR p_name = '' THEN
    RETURN QUERY SELECT false, 'Name is required';
    RETURN;
  END IF;

  IF p_email IS NULL OR p_email = '' THEN
    RETURN QUERY SELECT false, 'Email is required';
    RETURN;
  END IF;

  -- Insert lead
  INSERT INTO public.leads (name, email, phone, service, message)
  VALUES (p_name, p_email, p_phone, p_service, p_message)
  RETURNING id INTO v_lead_id;

  RETURN QUERY SELECT true, 'Lead registered successfully';
EXCEPTION WHEN OTHERS THEN
  RETURN QUERY SELECT false, SQLERRM;
END;
$$;

-- Grant appropriate permissions (remove public execute)
REVOKE EXECUTE ON FUNCTION public.register_lead(character varying, character varying, character varying, character varying, text) FROM anon;
REVOKE EXECUTE ON FUNCTION public.register_lead(character varying, character varying, character varying, character varying, text) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.register_lead(character varying, character varying, character varying, character varying, text) TO authenticated;

-- 3. Fix RLS Policies for leads table
-- Drop overly permissive policies
DROP POLICY IF EXISTS allow_insert_for_all ON public.leads;
DROP POLICY IF EXISTS allow_delete_for_authenticated ON public.leads;
DROP POLICY IF EXISTS allow_update_for_authenticated ON public.leads;

-- Create restrictive policies
CREATE POLICY leads_insert_authenticated ON public.leads
  FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY leads_update_own ON public.leads
  FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY leads_delete_own ON public.leads
  FOR DELETE
  USING (auth.uid() IS NOT NULL);

CREATE POLICY leads_select_authenticated ON public.leads
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

-- 4. Fix RLS Policies for metrics table
-- Drop overly permissive policy
DROP POLICY IF EXISTS metrics_allow_insert ON public.metrics;

-- Create restrictive policy
CREATE POLICY metrics_insert_authenticated ON public.metrics
  FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY metrics_select_authenticated ON public.metrics
  FOR SELECT
  USING (auth.uid() IS NOT NULL);

CREATE POLICY metrics_update_authenticated ON public.metrics
  FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

-- 5. Fix RLS Policies for quotations table
-- Drop overly permissive policies
DROP POLICY IF EXISTS quotations_allow_insert ON public.quotations;
DROP POLICY IF EXISTS quotations_allow_update ON public.quotations;

-- Create restrictive policies
CREATE POLICY quotations_insert_authenticated ON public.quotations
  FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY quotations_update_authenticated ON public.quotations
  FOR UPDATE
  USING (auth.uid() IS NOT NULL)
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY quotations_select_authenticated ON public.quotations
  FOR SELECT
  USING (auth.uid() IS NOT NULL);
