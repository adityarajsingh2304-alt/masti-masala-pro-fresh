drop policy if exists "Sender can send direct messages" on public.direct_messages;
drop policy if exists "Sender can send direct messages unless blocked" on public.direct_messages;
create policy "Sender can send direct messages unless blocked" on public.direct_messages for insert to authenticated
with check (auth.uid()=sender_id and sender_id<>recipient_id and not exists (
 select 1 from public.user_blocks b
 where (b.blocker_user_id=direct_messages.sender_id and b.blocked_user_id=direct_messages.recipient_id)
    or (b.blocker_user_id=direct_messages.recipient_id and b.blocked_user_id=direct_messages.sender_id)
));