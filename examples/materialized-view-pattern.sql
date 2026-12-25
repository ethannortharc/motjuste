-- PostgreSQL
CREATE TABLE landing_slips (
  id  bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  doc jsonb NOT NULL
);

CREATE TABLE price_list (
  species    text PRIMARY KEY,
  eur_per_kg numeric NOT NULL
);

INSERT INTO price_list VALUES ('cod', 6), ('hake', 5), ('sole', 14);

INSERT INTO landing_slips (doc) VALUES
  ('{"boat":"Marit","catch":[{"species":"cod","kg":40},{"species":"hake","kg":10}]}'),
  ('{"boat":"Little Tern","catch":[{"species":"cod","kg":25},{"species":"sole","kg":8}]}'),
  ('{"boat":"Gull Nine","catch":[{"species":"hake","kg":30},{"species":"cod","kg":15}]}'),
  ('{"boat":"Linnea","catch":[{"species":"sole","kg":12},{"species":"hake","kg":20}]}');

-- The result is computed now and stored as rows, shaped for the question
CREATE MATERIALIZED VIEW catch_by_species AS
SELECT p.species,
       sum(c.kg)                AS kg,
       sum(c.kg * p.eur_per_kg) AS earned_eur
FROM landing_slips AS s
CROSS JOIN LATERAL jsonb_to_recordset(s.doc -> 'catch') AS c(species text, kg numeric)
JOIN price_list AS p ON p.species = c.species
GROUP BY p.species;

CREATE UNIQUE INDEX ON catch_by_species (species);

-- Run by the 04:00 job: rebuilds the stored rows from the sources
REFRESH MATERIALIZED VIEW CONCURRENTLY catch_by_species;

-- 09:12: reads the stored row (300); slips and prices are not touched
SELECT earned_eur FROM catch_by_species WHERE species = 'hake';
