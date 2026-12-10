create or replace function public.live_join_room_presence(p_live_room_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $function$
declare
  v_host uuid;
  v_status text;
  v_count integer;
  v_name text;
  v_already_present boolean := false;
  v_lines text[] := array[
    'Welcome @%s to the live! Aapka yahan aana bahut achha laga. Enjoy the stream! 🌸',
    '@%s, mehfil mein aapka dil se swagat hai. Muskurate rahiye aur live enjoy kijiye! ✨',
    'Phoolon si khushboo, muskaan ka paighaam — @%s, welcome! Aapki entry se mehfil hui khaas. 🌷',
    '@%s, aaye ho toh pyaar se baithiye, hasi baantiye aur live ka maza lijiye. 💛',
    'Chaandni si roshni, khushiyon ka samaa — @%s, aapka swagat hai is mehfil mein! 🌙',
    '@%s, welcome welcome! Aaj ki mehfil mein aapki muskaan bhi zaroori hai. 😊',
    'Har naye mehmaan se mehfil sajti hai — @%s, aapka bahut bahut swagat hai! 🎉',
    '@%s, khush rahiye, safe rahiye aur host ke saath live enjoy kijiye. 🌼'
  ];
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  select host_user_id, status into v_host, v_status
  from public.public_live_rooms where id = p_live_room_id;

  if not found or v_status <> 'live' or v_host = auth.uid() then
    raise exception 'Live room is not available for viewer join';
  end if;

  select exists (
    select 1 from public.live_viewers
    where live_room_id = p_live_room_id
      and viewer_user_id = auth.uid()
      and last_seen_at > now() - interval '45 seconds'
  ) into v_already_present;

  insert into public.live_viewers(live_room_id, viewer_user_id, last_seen_at)
  values (p_live_room_id, auth.uid(), now())
  on conflict (live_room_id, viewer_user_id)
  do update set last_seen_at = now();

  if not v_already_present then
    select left(regexp_replace(coalesce(nullif(trim(display_name), ''), 'Member'), '[[:cntrl:]]', '', 'g'), 40)
      into v_name from public.profiles where id = auth.uid();
    v_name := coalesce(nullif(v_name, ''), 'Member');

    insert into public.live_chat_messages(live_room_id, sender_user_id, message, message_type)
    values (
      p_live_room_id, auth.uid(),
      format(v_lines[1 + floor(random() * array_length(v_lines, 1))::integer], v_name),
      'ai_welcome'
    );
  end if;

  select count(*) into v_count
  from public.live_viewers
  where live_room_id = p_live_room_id
    and last_seen_at > now() - interval '45 seconds';

  return jsonb_build_object('joined', true, 'viewer_count', v_count);
end
$function$;

revoke all on function public.live_join_room_presence(uuid) from public;
grant execute on function public.live_join_room_presence(uuid) to authenticated;
