ALTER TABLE public.syd_categories
    ADD COLUMN IF NOT EXISTS registration_closes_at timestamp with time zone;

DO $$
DECLARE
    target_count integer;
BEGIN
    SELECT count(*)
    INTO target_count
    FROM public.syd_categories
    WHERE name = 'Estafet Relay Vol 4'
      AND is_active IS TRUE;

    IF target_count <> 1 THEN
        RAISE EXCEPTION
            'Expected one active category named Estafet Relay Vol 4, found %',
            target_count;
    END IF;

    UPDATE public.syd_categories
    SET price = 4000,
        max_participants = 64,
        registration_closes_at = '2026-12-18 15:00:00+07'::timestamptz,
        updated_at = now()
    WHERE name = 'Estafet Relay Vol 4'
      AND is_active IS TRUE;
END
$$;
