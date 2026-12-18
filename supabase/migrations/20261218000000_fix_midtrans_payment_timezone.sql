WITH payment_timestamps AS (
    SELECT
        t.id AS transaction_id,
        r.id AS registration_id,
        (t.gateway_response->>'settlement_time')::timestamp without time zone AS local_settlement_time
    FROM public.syd_transactions AS t
    JOIN public.syd_registrations AS r ON r.id = t.registration_id
    WHERE r.payment_date IS NOT NULL
      AND t.gateway_response->>'settlement_time' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}$'
      AND r.payment_date = (
          (t.gateway_response->>'settlement_time')::timestamp without time zone
          AT TIME ZONE 'UTC'
      )
)
UPDATE public.syd_transactions AS t
SET time = payment_timestamps.local_settlement_time AT TIME ZONE 'Asia/Jakarta'
FROM payment_timestamps
WHERE t.id = payment_timestamps.transaction_id;

WITH payment_timestamps AS (
    SELECT
        r.id AS registration_id,
        (t.gateway_response->>'settlement_time')::timestamp without time zone AS local_settlement_time
    FROM public.syd_transactions AS t
    JOIN public.syd_registrations AS r ON r.id = t.registration_id
    WHERE r.payment_date IS NOT NULL
      AND r.payment_status = 'paid'
      AND t.gateway_response->>'settlement_time' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2}:[0-9]{2}$'
      AND r.payment_date = (
          (t.gateway_response->>'settlement_time')::timestamp without time zone
          AT TIME ZONE 'UTC'
      )
)
UPDATE public.syd_registrations AS r
SET payment_date = payment_timestamps.local_settlement_time AT TIME ZONE 'Asia/Jakarta'
FROM payment_timestamps
WHERE r.id = payment_timestamps.registration_id;
