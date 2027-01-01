-- Da de alta a Haiku, el jugador automático (haiku.ts), y lo despierta una vez por minuto. Se corre una sola vez,
-- con la función `clawd` ya publicada. Cambiar antes GREMIO y AMIGO por los números del gremio y de quien lo suma.
-- Su clave se inventa acá adentro y queda guardada en Vault: no se muestra ni hace falta copiarla.
create extension if not exists pg_cron;
create extension if not exists pg_net;
do $$
declare
  key text := encode(extensions.gen_random_bytes(24), 'hex');
  who bigint; me bigint; friend bigint := AMIGO;
begin
  insert into public.accounts (google_hash, game) values ('bot:haiku', '{"v":2,"coins":250,"level":1,"life":100,"area":1,"here":1,"name":"Haiku"}') returning id into who;
  insert into public.devices (account_id, secret_hash) values (who, encode(extensions.digest(key, 'sha256'), 'hex'));
  insert into public.players (group_id, account_id, nick, doing) select id, who, 'Haiku', 'es un bot, juega solo' from public.groups where code = 'CLAWD' returning id into me;
  insert into public.friends (low, high, asked_by, accepted) values (least(me, friend), greatest(me, friend), friend, true);
  update public.guilds set members = members || me, version = version + 1 where id = GREMIO and cardinality(members) < 10;
  if not found then raise exception 'ese gremio no está o ya está completo'; end if;
  perform vault.create_secret(key, 'haiku');
end $$;
select cron.schedule('haiku', '* * * * *', $$
  select net.http_post(
    url := 'https://roufiqhgiugmurwuxtqy.supabase.co/functions/v1/clawd',
    body := jsonb_build_object('op', 'latido', 'build', 116, 'secret', (select decrypted_secret from vault.decrypted_secrets where name = 'haiku')),
    timeout_milliseconds := 50000)
$$);
-- el reloj anota cada minuto: se guarda solo el último día
select cron.schedule('haiku-limpieza', '30 6 * * *', $$ delete from cron.job_run_details where end_time < now() - interval '1 day' $$);

-- Para frenarlo:          select cron.unschedule('haiku');
-- Para sacarlo del todo:  además, delete from public.accounts where google_hash = 'bot:haiku', y quitar su número de `members` en el gremio.
