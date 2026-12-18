-- Keep the exact owner-authored welcome copy requested for new users and approved hosts.
create or replace function public.masti_send_owner_welcome(p_user_id uuid, p_kind text)
returns void
language plpgsql
security definer
set search_path to public, auth
as $function$
declare
  v_owner uuid;
  v_body text;
begin
  select id into v_owner from public.profiles
  where is_owner is true order by created_at asc limit 1;
  if v_owner is null or v_owner = p_user_id then return; end if;

  if p_kind = 'host' then
    v_body := '🌸 Welcome to Masti Masala Pro Family! 🌸

Dear Host,

Aapka hamare chhote se parivar mein dil se swagat hai! ❤️

Yeh platform sirf earning ka zariya nahi, balki ek aisi jagah hai jahan hum ek doosre ki respect, happiness aur success ka khayal rakhenge.

Aapko kabhi bhi kisi tarah ki problem, payment issue, technical difficulty ya suggestion ho, toh bina hesitation seedha mujhe message karna.

Main aapki baat sunne aur help karne ke liye hamesha available rehne ki koshish karunga.

Aapki success hi hamare parivar ki success hai. 🥰

Lots of love,
ADI_2304
Founder & Owner – Masti Masala Pro 👑';
  else
    v_body := '💖 Welcome to Masti Masala Pro! 💖

Hello Dear,

Hamare Masti Masala Pro Family mein aapka bahut-bahut swagat hai! 🌷

Umeed hai yahan aapko naye dost, achhe moments aur dher saari khushiyan milengi.

Hamare liye har user important hai. Aapki happiness, safety aur respect hamari priority hai.

Kabhi bhi koi problem, complaint ya suggestion ho, toh aap seedha mujhe message kar sakte hain. Main aapki baat zaroor sununga.

Yahan aap sirf ek user nahi, hamare parivar ka hissa hain. ❤️

Stay happy, stay blessed! 🌸

With love,
ADI_2304
Founder & Owner – Masti Masala Pro 👑';
  end if;

  insert into public.direct_messages(sender_id, recipient_id, body)
  values (v_owner, p_user_id, v_body);
end
$function$;

-- The main owner-welcome trigger already sends the approved-host DM.
-- Remove the legacy trigger that sent a second, differently worded welcome.
drop trigger if exists verified_female_host_welcome on public.host_applications;
