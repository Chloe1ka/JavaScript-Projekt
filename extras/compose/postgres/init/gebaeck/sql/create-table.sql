-- Aufruf: psql --dbname=gebaeck --username=gebaeck --file=/init/gebaeck/sql/create-table.sql

SET search_path TO gebaeck;

CREATE TABLE IF NOT EXISTS gebaeck (
    id            integer GENERATED ALWAYS AS IDENTITY(START WITH 1000) PRIMARY KEY,
    version       integer NOT NULL DEFAULT 0,
    erzeugt       timestamp NOT NULL DEFAULT NOW(),
    aktualisiert  timestamp NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gebaeck_name (
    id          integer GENERATED ALWAYS AS IDENTITY(START WITH 1000) PRIMARY KEY,
    name        text NOT NULL,
    gebaeck_id  integer NOT NULL UNIQUE REFERENCES gebaeck ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS zutat (
    id           integer GENERATED ALWAYS AS IDENTITY(START WITH 1000) PRIMARY KEY,
    bezeichnung  text NOT NULL,
    gebaeck_id   integer NOT NULL REFERENCES gebaeck ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS zutat_gebaeck_id_idx ON zutat(gebaeck_id);
