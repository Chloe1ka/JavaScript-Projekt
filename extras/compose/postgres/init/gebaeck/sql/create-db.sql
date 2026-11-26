-- Aufruf: psql --dbname=postgres --username=postgres --file=/init/gebaeck/sql/create-db.sql

CREATE USER gebaeck PASSWORD 'p';

CREATE DATABASE gebaeck;

GRANT ALL ON DATABASE gebaeck TO gebaeck;

-- Tablespace entfaellt: der laufende Container hat kein Volume /tablespace.
-- CREATE TABLESPACE gebaeckspace OWNER gebaeck LOCATION '/tablespace/gebaeck';
