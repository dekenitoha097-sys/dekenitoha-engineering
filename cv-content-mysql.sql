-- Stored CV content. A JSON document makes all sections editable without
-- needing a schema migration whenever you add a new CV field.
CREATE TABLE IF NOT EXISTS portfolio_cv_content (
    id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
    content JSON NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
