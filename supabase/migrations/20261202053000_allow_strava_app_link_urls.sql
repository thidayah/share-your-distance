BEGIN;

ALTER TABLE public.syd_registrations
    DROP CONSTRAINT IF EXISTS syd_registrations_strava_url_check;

ALTER TABLE public.syd_registrations
    ADD CONSTRAINT syd_registrations_strava_url_check CHECK (
        strava_url = ''
        OR strava_url ~* '^https://(www\.)?strava\.com/'
        OR strava_url ~* '^https://strava\.app\.link/[a-z0-9_-]+/?([?#].*)?$'
    );

COMMIT;
