-- Aufruf: psql --dbname=gebaeck --username=gebaeck --file=/init/gebaeck/sql/create-schema.sql

CREATE SCHEMA IF NOT EXISTS AUTHORIZATION gebaeck;

ALTER ROLE gebaeck SET search_path = 'gebaeck';
