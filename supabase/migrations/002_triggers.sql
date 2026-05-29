-- ============================================================
-- Wasla – Auto-profile creation trigger
-- Creates profile + vendor/wholesaler profile on user signup
-- ============================================================

create or replace function public.handle_new_user()
returns trigger as $$
declare
  _role text;
  _full_name text;
  _phone text;
  _city text;
  _factory_name text;
  _business_name text;
begin
  _role          := coalesce(new.raw_user_meta_data->>'role', 'wholesaler');
  _full_name     := coalesce(new.raw_user_meta_data->>'full_name', '');
  _phone         := new.raw_user_meta_data->>'phone';
  _city          := new.raw_user_meta_data->>'city';
  _factory_name  := new.raw_user_meta_data->>'factory_name';
  _business_name := new.raw_user_meta_data->>'business_name';

  -- Create base profile
  insert into public.profiles (id, role, full_name, phone, city)
  values (new.id, _role, _full_name, _phone, _city);

  -- Create role-specific profile
  if _role = 'vendor' then
    insert into public.vendor_profiles (user_id, factory_name, city)
    values (new.id, coalesce(_factory_name, _full_name), _city);
  elsif _role = 'wholesaler' then
    insert into public.wholesaler_profiles (user_id, business_name, city, phone)
    values (new.id, coalesce(_business_name, _full_name), _city, _phone);
  end if;

  return new;
end;
$$ language plpgsql security definer;

-- Drop existing trigger if exists
drop trigger if exists on_auth_user_created on auth.users;

-- Create trigger
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- Review rating update trigger
-- Auto-updates rating/total_reviews on vendor/wholesaler profiles
-- ============================================================

create or replace function public.update_target_rating()
returns trigger as $$
declare
  _avg numeric;
  _count int;
begin
  select avg(rating), count(*) into _avg, _count
  from public.reviews
  where target_id = new.target_id and target_role = new.target_role;

  if new.target_role = 'vendor' then
    update public.vendor_profiles
    set rating = round(_avg, 1), total_reviews = _count
    where id = new.target_id;
  elsif new.target_role = 'wholesaler' then
    update public.wholesaler_profiles
    set rating = round(_avg, 1), total_reviews = _count
    where id = new.target_id;
  end if;

  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_review_created on public.reviews;

create trigger on_review_created
  after insert on public.reviews
  for each row execute function public.update_target_rating();

-- ============================================================
-- Order notification trigger
-- Creates notifications when order status changes
-- ============================================================

create or replace function public.notify_order_status()
returns trigger as $$
declare
  _vendor_user_id uuid;
  _wholesaler_user_id uuid;
begin
  select user_id into _vendor_user_id from public.vendor_profiles where id = new.vendor_id;
  select user_id into _wholesaler_user_id from public.wholesaler_profiles where id = new.wholesaler_id;

  -- Notify vendor of new order
  if tg_op = 'INSERT' then
    insert into public.notifications (user_id, type, title, message, metadata)
    values (
      _vendor_user_id,
      'new_order',
      'New Order Received',
      'You have a new order #' || left(new.id::text, 8),
      jsonb_build_object('order_id', new.id)
    );
  end if;

  -- Notify wholesaler of status change
  if tg_op = 'UPDATE' and old.status != new.status then
    insert into public.notifications (user_id, type, title, message, metadata)
    values (
      _wholesaler_user_id,
      'order_status',
      'Order Status Updated',
      'Your order #' || left(new.id::text, 8) || ' is now ' || new.status,
      jsonb_build_object('order_id', new.id, 'status', new.status)
    );
  end if;

  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_order_change on public.orders;

create trigger on_order_change
  after insert or update on public.orders
  for each row execute function public.notify_order_status();
