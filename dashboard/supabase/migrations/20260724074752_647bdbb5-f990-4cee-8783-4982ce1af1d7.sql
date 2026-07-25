
CREATE TYPE public.project_key AS ENUM ('sdd_core', 'centcom', 'agent_workflow');
CREATE TYPE public.item_status AS ENUM ('not_started','on_track','at_risk','blocked','awaiting_decision','complete');
CREATE TYPE public.priority AS ENUM ('low','medium','high','critical');
CREATE TYPE public.roadmap_kind AS ENUM ('goal','work_package','task');
CREATE TYPE public.raid_type AS ENUM ('risk','assumption','issue','dependency');
CREATE TYPE public.raid_status AS ENUM ('open','triaged','assigned','in_progress','pending_acceptance','closed','deferred','accepted_risk','invalidated','reopened');

CREATE TABLE public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key project_key NOT NULL UNIQUE,
  name text NOT NULL,
  description text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT ALL ON public.projects TO service_role;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "projects_public_read" ON public.projects FOR SELECT USING (true);

CREATE TABLE public.phases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  name text NOT NULL,
  sequence int NOT NULL,
  planned_start date,
  planned_end date,
  status item_status NOT NULL DEFAULT 'not_started'
);
GRANT SELECT ON public.phases TO anon, authenticated;
GRANT ALL ON public.phases TO service_role;
ALTER TABLE public.phases ENABLE ROW LEVEL SECURITY;
CREATE POLICY "phases_public_read" ON public.phases FOR SELECT USING (true);

CREATE TABLE public.roadmap_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  phase_id uuid REFERENCES public.phases(id) ON DELETE SET NULL,
  parent_id uuid REFERENCES public.roadmap_items(id) ON DELETE CASCADE,
  kind roadmap_kind NOT NULL,
  identifier text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  owner text,
  status item_status NOT NULL DEFAULT 'not_started',
  priority priority NOT NULL DEFAULT 'medium',
  planned_date date,
  actual_date date,
  percent_complete int NOT NULL DEFAULT 0 CHECK (percent_complete BETWEEN 0 AND 100),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.roadmap_items TO anon, authenticated;
GRANT ALL ON public.roadmap_items TO service_role;
ALTER TABLE public.roadmap_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "roadmap_items_public_read" ON public.roadmap_items FOR SELECT USING (true);

CREATE TABLE public.roadmap_dependencies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_item_id uuid NOT NULL REFERENCES public.roadmap_items(id) ON DELETE CASCADE,
  to_item_id uuid NOT NULL REFERENCES public.roadmap_items(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'finish_to_start'
);
GRANT SELECT ON public.roadmap_dependencies TO anon, authenticated;
GRANT ALL ON public.roadmap_dependencies TO service_role;
ALTER TABLE public.roadmap_dependencies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "roadmap_deps_public_read" ON public.roadmap_dependencies FOR SELECT USING (true);

CREATE TABLE public.raid_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  roadmap_item_id uuid REFERENCES public.roadmap_items(id) ON DELETE SET NULL,
  type raid_type NOT NULL,
  identifier text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  priority priority NOT NULL DEFAULT 'medium',
  status raid_status NOT NULL DEFAULT 'open',
  owner text,
  resolver text,
  due_date date,
  closed_date date,
  recommended_action text,
  closure_criteria text,
  type_fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  awaiting_decision boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.raid_items TO anon, authenticated;
GRANT ALL ON public.raid_items TO service_role;
ALTER TABLE public.raid_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "raid_items_public_read" ON public.raid_items FOR SELECT USING (true);

CREATE TABLE public.evidence_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  raid_item_id uuid REFERENCES public.raid_items(id) ON DELETE CASCADE,
  roadmap_item_id uuid REFERENCES public.roadmap_items(id) ON DELETE CASCADE,
  label text NOT NULL,
  url text,
  source_repo text,
  source_commit text,
  source_path text,
  CHECK (raid_item_id IS NOT NULL OR roadmap_item_id IS NOT NULL)
);
GRANT SELECT ON public.evidence_links TO anon, authenticated;
GRANT ALL ON public.evidence_links TO service_role;
ALTER TABLE public.evidence_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "evidence_links_public_read" ON public.evidence_links FOR SELECT USING (true);

INSERT INTO public.projects (key, name, description) VALUES
  ('sdd_core','SDD-Core','Canonical Spec-Driven Development methodology and toolchain'),
  ('centcom','CENTCOM Dashboard','Operational command dashboard consuming SDD artifacts'),
  ('agent_workflow','SDD-Core Agent Workflow','Agent orchestration + program execution control');

INSERT INTO public.phases (project_id, name, sequence, planned_start, planned_end, status)
SELECT p.id, x.name, x.seq, x.ps::date, x.pe::date, x.st::item_status
FROM public.projects p
JOIN (VALUES
  ('sdd_core','Foundation',1,'2026-01-05','2026-02-28','complete'),
  ('sdd_core','Methodology v2',2,'2026-03-01','2026-05-15','on_track'),
  ('sdd_core','Adoption',3,'2026-05-16','2026-08-30','not_started'),
  ('centcom','Discovery',1,'2026-02-01','2026-03-15','complete'),
  ('centcom','Core Build',2,'2026-03-16','2026-06-30','at_risk'),
  ('centcom','Hardening',3,'2026-07-01','2026-09-15','not_started'),
  ('agent_workflow','Governance',1,'2026-04-01','2026-05-30','on_track'),
  ('agent_workflow','Dashboard MVP',2,'2026-06-01','2026-08-15','on_track'),
  ('agent_workflow','Workflow + Audit',3,'2026-08-16','2026-11-30','not_started')
) AS x(pk,name,seq,ps,pe,st) ON p.key::text = x.pk;

INSERT INTO public.roadmap_items (project_id, phase_id, kind, identifier, title, owner, status, priority, planned_date, actual_date, percent_complete)
SELECT p.id, ph.id, 'goal'::roadmap_kind, x.ident, x.title, x.owner, x.st::item_status, x.pr::priority, x.pd::date, NULLIF(x.ad,'')::date, x.pct
FROM public.projects p
JOIN public.phases ph ON ph.project_id = p.id
JOIN (VALUES
  ('sdd_core','Methodology v2','SDD-G-01','Publish Methodology v2 spec','A. Chen','on_track','high','2026-05-15','',55),
  ('sdd_core','Methodology v2','SDD-G-02','Reference implementation','R. Patel','at_risk','high','2026-05-10','',30),
  ('centcom','Core Build','CC-G-01','Command surface v1','J. Wong','at_risk','critical','2026-06-30','',45),
  ('centcom','Core Build','CC-G-02','Realtime status pipeline','M. Alvarez','awaiting_decision','high','2026-06-15','',35),
  ('agent_workflow','Governance','AWF-G-00','Adopt local governance + pin SDD-Core version','Agent Zero','complete','high','2026-05-30','2026-05-28',100),
  ('agent_workflow','Dashboard MVP','AWF-G-01','Read-only dashboard MVP','Codex','on_track','critical','2026-08-15','',20),
  ('agent_workflow','Dashboard MVP','AWF-G-02','GitHub source import','Codex','not_started','high','2026-08-15','',0)
) AS x(pk,phn,ident,title,owner,st,pr,pd,ad,pct)
  ON p.key::text = x.pk AND ph.name = x.phn;

INSERT INTO public.roadmap_items (project_id, phase_id, parent_id, kind, identifier, title, owner, status, priority, planned_date, percent_complete)
SELECT parent.project_id, parent.phase_id, parent.id, 'work_package'::roadmap_kind, x.ident, x.title, x.owner, x.st::item_status, x.pr::priority, x.pd::date, x.pct
FROM public.roadmap_items parent
JOIN (VALUES
  ('SDD-G-01','SDD-WP-01','Draft lifecycle diagrams','A. Chen','complete','high','2026-04-01',100),
  ('SDD-G-01','SDD-WP-02','Clarify Gate 2 criteria','A. Chen','on_track','high','2026-04-30',60),
  ('SDD-G-02','SDD-WP-03','Reference project scaffolding','R. Patel','blocked','critical','2026-05-01',20),
  ('CC-G-01','CC-WP-01','Auth + tenant model','J. Wong','complete','high','2026-04-20',100),
  ('CC-G-01','CC-WP-02','Widget framework','J. Wong','at_risk','high','2026-06-10',40),
  ('AWF-G-01','AWF-WP-01','Executive Overview view','Codex','on_track','high','2026-07-15',35),
  ('AWF-G-01','AWF-WP-02','Roadmap view','Codex','on_track','high','2026-07-30',20),
  ('AWF-G-01','AWF-WP-03','RAID Register view','Codex','on_track','high','2026-08-10',15)
) AS x(parent_ident,ident,title,owner,st,pr,pd,pct)
  ON parent.identifier = x.parent_ident;

INSERT INTO public.roadmap_dependencies (from_item_id, to_item_id, kind)
SELECT a.id, b.id, 'finish_to_start'
FROM public.roadmap_items a, public.roadmap_items b
WHERE (a.identifier, b.identifier) IN (
  ('SDD-WP-01','SDD-WP-03'),
  ('AWF-G-00','AWF-G-01'),
  ('CC-WP-01','CC-WP-02')
);

INSERT INTO public.raid_items (project_id, roadmap_item_id, type, identifier, title, description, priority, status, owner, resolver, due_date, recommended_action, closure_criteria, type_fields, awaiting_decision)
SELECT p.id, ri.id, x.tp::raid_type, x.ident, x.title, x.descr, x.pr::priority, x.st::raid_status, x.owner, x.resolver, x.due::date, x.action, x.closure, x.tf::jsonb, x.awd
FROM (VALUES
  ('agent_workflow', NULL, 'risk','AWF-R-01','SQLite conflicts with Cloudflare Worker host','Goal §6 mandates SQLite as system of record. Current stack targets Cloudflare Workers where on-disk SQLite is not available.','critical','open','Codex','Agent Zero','2026-07-20','Request formal waiver or migrate to D1/Turso.','Written direction from Agent Zero recorded as a decision.','{"likelihood":"high","impact":"high","exposure":"critical","mitigation":"Use Lovable Cloud Postgres in demo","contingency":"Migrate to Turso libSQL","trigger":"Any commitment to SQLite in production","review_date":"2026-07-15"}', true),
  ('agent_workflow', NULL, 'assumption','AWF-A-01','Preconditions §2 items 1-4 will be committed to GitHub before Gate 2','Program Architecture Decision, roadmap, and RAID workbook must exist at canonical paths.','high','open','Agent Zero','Agent Zero','2026-07-30','Confirm SHAs and paths.','Digests captured in traceability matrix.','{"validation_method":"repo inspection","validation_owner":"Agent Zero","validation_outcome":null}', false),
  ('agent_workflow','AWF-G-01','issue','AWF-I-01','Role and authority model undefined','Goal §7 references authorized roles but no IdP or role→action mapping.','high','triaged','Codex','Agent Zero','2026-07-25','Draft roles matrix and confirm identity provider.','Roles matrix accepted; auth pathway chosen.','{"severity":"high","root_cause":"Goal document defers auth to specification","corrective_action":"Produce roles matrix in spec.md"}', true),
  ('agent_workflow','AWF-G-02','dependency','AWF-D-01','Canonical RAID workbook path + schema','Import cannot start until source format is pinned.','high','open','Agent Zero','A. Chen','2026-08-01','Pin path, format (CSV/JSON/MD), and column contract.','Source contract documented and referenced.','{"provider":"SDD-Core","consumer":"Agent Workflow import","prerequisite":"Committed workbook","need_by":"2026-08-01","dependency_status":"open"}', false),
  ('centcom','CC-WP-02','risk','CC-R-01','Widget framework may miss June deadline','Discovery revealed higher complexity than estimated.','high','in_progress','J. Wong','J. Wong','2026-06-05','Reduce initial widget set; defer chart widgets.','Revised scope approved and burndown recovering.','{"likelihood":"medium","impact":"high","exposure":"high","mitigation":"Scope reduction","contingency":"Slip to Hardening phase","trigger":"Sprint velocity <70%","review_date":"2026-05-25"}', false),
  ('centcom','CC-G-02','issue','CC-I-01','Realtime provider selection pending','Two providers being evaluated; decision blocks CC-G-02.','critical','pending_acceptance','M. Alvarez','Agent Zero','2026-06-01','Approve recommended provider.','Decision record filed in GitHub.','{"severity":"critical","root_cause":"Awaiting benchmark results","corrective_action":"Publish benchmark and recommendation"}', true),
  ('sdd_core','SDD-WP-03','issue','SDD-I-01','Reference project scaffolding blocked','Missing lifecycle diagrams from WP-01 have shifted; needs re-baseline.','high','assigned','R. Patel','R. Patel','2026-05-20','Rework against final diagrams.','WP-03 unblocked; tasks entered.','{"severity":"high","root_cause":"Upstream dependency shift","corrective_action":"Re-baseline plan"}', false),
  ('sdd_core', NULL, 'assumption','SDD-A-01','Adoption budget approved for Q3','Adoption phase assumes funded champions across three teams.','medium','open','A. Chen','A. Chen','2026-06-30','Confirm with sponsors.','Budget confirmed in writing.','{"validation_method":"sponsor confirmation","validation_owner":"A. Chen","validation_outcome":null}', false),
  ('agent_workflow', NULL, 'issue','AWF-I-02','Duplicate decisions mis-tagged as dependencies','Existing workbook conflates decisions with dependencies (§5.3).','medium','closed','Codex','Codex','2026-06-15','Retag as decision records during import.','Traceability shows zero mis-tags.','{"severity":"medium","root_cause":"Legacy workbook conventions","corrective_action":"Add decision record type in import script"}', false)
) AS x(pk, roadmap_ident, tp, ident, title, descr, pr, st, owner, resolver, due, action, closure, tf, awd)
JOIN public.projects p ON p.key::text = x.pk
LEFT JOIN public.roadmap_items ri ON ri.identifier = x.roadmap_ident;

UPDATE public.raid_items SET closed_date = current_date - 3, updated_at = now() - interval '3 days' WHERE identifier='AWF-I-02';

INSERT INTO public.evidence_links (raid_item_id, label, url, source_repo, source_path)
SELECT id, 'Goal document', 'https://github.com/hanax-ai/sdd-core-agent-workflow/blob/main/goals/GOAL-AWF-DASHBOARD-001.md','hanax-ai/sdd-core-agent-workflow','goals/GOAL-AWF-DASHBOARD-001.md'
FROM public.raid_items WHERE identifier IN ('AWF-R-01','AWF-A-01','AWF-I-01','AWF-D-01');
