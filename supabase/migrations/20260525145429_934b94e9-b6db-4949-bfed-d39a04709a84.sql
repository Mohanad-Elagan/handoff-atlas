
-- Pathway stage enum
CREATE TYPE public.pathway_stage AS ENUM (
  'pre_clinical',
  'counseling',
  'active_clinical',
  'referral_transition',
  'post_clinical'
);

CREATE TYPE public.risk_category AS ENUM ('low','moderate','high');
CREATE TYPE public.trend_t AS ENUM ('improving','stable','worsening');

-- Synthetic clients (no PHI)
CREATE TABLE public.clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_id TEXT NOT NULL UNIQUE,
  stage public.pathway_stage NOT NULL,
  assigned_clinician TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Check-ins (CDFS)
CREATE TABLE public.checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES public.clients(id) ON DELETE CASCADE,
  stage public.pathway_stage NOT NULL,
  item1 SMALLINT NOT NULL,
  item2 SMALLINT NOT NULL,
  item3 SMALLINT NOT NULL,
  item4 SMALLINT NOT NULL,
  item5 SMALLINT NOT NULL,
  item6 SMALLINT NOT NULL,
  item7 SMALLINT NOT NULL,
  item8 SMALLINT NOT NULL,
  item9 SMALLINT NOT NULL,
  item10 SMALLINT NOT NULL,
  open_response TEXT,
  risk_score SMALLINT NOT NULL,
  risk_category public.risk_category NOT NULL,
  primary_mechanism TEXT NOT NULL,
  secondary_mechanism TEXT,
  recommended_action TEXT NOT NULL,
  trend public.trend_t,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX ON public.checkins (client_id, created_at DESC);

-- Clinician notes (demo only)
CREATE TABLE public.clinician_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE CASCADE,
  author_label TEXT NOT NULL DEFAULT 'Demo Clinician',
  note_text TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Follow-ups
CREATE TABLE public.followups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES public.clients(id) ON DELETE CASCADE,
  action_type TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- RLS (demo: open read/write, no PHI)
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinician_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.followups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "demo read clients" ON public.clients FOR SELECT USING (true);
CREATE POLICY "demo insert clients" ON public.clients FOR INSERT WITH CHECK (true);

CREATE POLICY "demo read checkins" ON public.checkins FOR SELECT USING (true);
CREATE POLICY "demo insert checkins" ON public.checkins FOR INSERT WITH CHECK (true);

CREATE POLICY "demo read notes" ON public.clinician_notes FOR SELECT USING (true);
CREATE POLICY "demo insert notes" ON public.clinician_notes FOR INSERT WITH CHECK (true);

CREATE POLICY "demo read followups" ON public.followups FOR SELECT USING (true);
CREATE POLICY "demo insert followups" ON public.followups FOR INSERT WITH CHECK (true);
CREATE POLICY "demo update followups" ON public.followups FOR UPDATE USING (true) WITH CHECK (true);
