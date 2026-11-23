-- neutral data of the project
CREATE TABLE IF NOT EXISTS projects (
  slug       TEXT NOT NULL PRIMARY KEY
             CHECK (slug NOT GLOB '*[^a-z0-9-]*'),
  kind       TEXT NOT NULL CHECK (kind IN ('project', 'side-quest')),
  status     TEXT NOT NULL CHECK (status IN ('planned', 'in_progress', 'completed', 'ongoing')),
  completed  TEXT CHECK (completed IS date(completed)),
  live_url   TEXT,
  open_link  TEXT,
  image_src  TEXT,
  sort_order INTEGER NOT NULL
  CHECK ((status = 'completed') = (completed IS NOT NULL))
) STRICT;

-- project texts per locale
CREATE TABLE IF NOT EXISTS project_translations (
  project_slug TEXT NOT NULL
               REFERENCES projects (slug) ON DELETE CASCADE ON UPDATE CASCADE,
  locale       TEXT NOT NULL CHECK (locale IN ('pt', 'en')),
  name         TEXT NOT NULL,
  short        TEXT NOT NULL,
  description  TEXT NOT NULL,
  image_alt    TEXT,
  PRIMARY KEY (project_slug, locale)
) STRICT;

-- highlights per locale, in the order written in the json
CREATE TABLE IF NOT EXISTS project_highlights (
  project_slug TEXT NOT NULL
               REFERENCES projects (slug) ON DELETE CASCADE ON UPDATE CASCADE,
  locale       TEXT NOT NULL CHECK (locale IN ('pt', 'en')),
  position     INTEGER NOT NULL,
  text         TEXT NOT NULL,
  PRIMARY KEY (project_slug, locale, position)
) STRICT;

CREATE TABLE IF NOT EXISTS project_stack (
  project_slug TEXT NOT NULL
               REFERENCES projects (slug) ON DELETE CASCADE ON UPDATE CASCADE,
  layer        TEXT NOT NULL
               CHECK (layer IN ('frontend', 'backend', 'database', 'infra')),
  name         TEXT NOT NULL,
  language     TEXT,
  PRIMARY KEY (project_slug, layer, name)
) STRICT;

-- stack comments per locale, items without a comment have no rows here
CREATE TABLE IF NOT EXISTS project_stack_translations (
  project_slug TEXT NOT NULL,
  layer        TEXT NOT NULL,
  name         TEXT NOT NULL,
  locale       TEXT NOT NULL CHECK (locale IN ('pt', 'en')),
  comment      TEXT NOT NULL,
  PRIMARY KEY (project_slug, layer, name, locale),
  FOREIGN KEY (project_slug, layer, name)
    REFERENCES project_stack (project_slug, layer, name)
    ON DELETE CASCADE ON UPDATE CASCADE
) STRICT;

CREATE TABLE IF NOT EXISTS tags (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
) STRICT;

CREATE TABLE IF NOT EXISTS project_tags (
  project_slug TEXT NOT NULL
               REFERENCES projects (slug) ON DELETE CASCADE ON UPDATE CASCADE,
  tag_id       INTEGER NOT NULL REFERENCES tags (id) ON DELETE CASCADE,
  position     INTEGER NOT NULL,
  PRIMARY KEY (project_slug, tag_id)
) STRICT;

-- search by tags
CREATE INDEX IF NOT EXISTS idx_project_tags_tag_id ON project_tags (tag_id);

-- listing by kind, ordered by sort_order
CREATE INDEX IF NOT EXISTS idx_projects_kind_sort ON projects (kind, sort_order);