-- page and locale
CREATE TABLE IF NOT EXISTS page_views (
  page   VARCHAR(120) NOT NULL,
  locale ENUM('pt', 'en') NOT NULL,
  hour   DATETIME NOT NULL,
  count  INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (page, locale, hour),
  INDEX idx_page_views_hour (hour)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- clicks on the fixed links of the site
CREATE TABLE IF NOT EXISTS link_clicks (
  target ENUM('github', 'linkedin', 'contact_submit') NOT NULL,
  hour   DATETIME NOT NULL,
  count  INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (target, hour),
  INDEX idx_link_clicks_hour (hour)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- clicks on the links of each project
CREATE TABLE IF NOT EXISTS project_clicks (
  project_slug VARCHAR(100) NOT NULL,
  link         ENUM('live', 'repo') NOT NULL,
  hour         DATETIME NOT NULL,
  count        INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (project_slug, link, hour),
  INDEX idx_project_clicks_hour (hour)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ?ref= or the referrer domain
CREATE TABLE IF NOT EXISTS visit_sources (
  source VARCHAR(100) NOT NULL,
  hour   DATETIME NOT NULL,
  count  INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (source, hour),
  INDEX idx_visit_sources_hour (hour)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- tags by place of the click
CREATE TABLE IF NOT EXISTS tag_clicks (
  tag    VARCHAR(50) NOT NULL,
  origin ENUM('home_icon', 'project_card') NOT NULL,
  hour   DATETIME NOT NULL,
  count  INT UNSIGNED NOT NULL DEFAULT 0,
  PRIMARY KEY (tag, origin, hour),
  INDEX idx_tag_clicks_hour (hour)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;