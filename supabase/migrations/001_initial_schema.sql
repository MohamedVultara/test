-- ============================================================
-- Wasla – Initial Schema
-- Vendor (Factory) → Wholesaler B2B marketplace
-- ============================================================

-- ── Profiles (auto-created on signup) ──
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null check (role in ('admin','vendor','wholesaler')),
  full_name   text not null,
  phone       text,
  city        text,
  created_at  timestamptz default now()
);

-- ── Vendor Profiles ──
create table if not exists public.vendor_profiles (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null unique references public.profiles(id) on delete cascade,
  factory_name         text not null,
  city                 text,
  location_lat         double precision,
  location_lng         double precision,
  rating               numeric(2,1) default 0,
  total_reviews        int default 0,
  is_verified          boolean default false,
  is_active            boolean default true,
  logo_url             text,
  description          text,
  verification_status  text default 'pending' check (verification_status in ('pending','approved','rejected')),
  papers_url           text,
  created_at           timestamptz default now()
);

-- ── Wholesaler Profiles ──
create table if not exists public.wholesaler_profiles (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null unique references public.profiles(id) on delete cascade,
  business_name        text not null,
  city                 text,
  phone                text,
  location_lat         double precision,
  location_lng         double precision,
  rating               numeric(2,1) default 0,
  total_reviews        int default 0,
  verification_status  text default 'pending' check (verification_status in ('pending','approved','rejected')),
  papers_url           text,
  created_at           timestamptz default now()
);

-- ── Vendor Pages (private to vendor) ──
create table if not exists public.vendor_pages (
  id          uuid primary key default gen_random_uuid(),
  vendor_id   uuid not null references public.vendor_profiles(id) on delete cascade,
  title       text not null,
  description text,
  is_active   boolean default true,
  created_at  timestamptz default now()
);

-- ── Products ──
create table if not exists public.products (
  id                uuid primary key default gen_random_uuid(),
  vendor_id         uuid not null references public.vendor_profiles(id) on delete cascade,
  page_id           uuid not null references public.vendor_pages(id) on delete cascade,
  name              text not null,
  description       text,
  price             numeric(12,2) not null,
  available_amount  int not null default 0,
  min_order_amount  int,
  image_url         text,
  video_url         text,
  is_active         boolean default true,
  created_at        timestamptz default now()
);

-- ── Orders ──
create table if not exists public.orders (
  id                uuid primary key default gen_random_uuid(),
  wholesaler_id     uuid not null references public.wholesaler_profiles(id) on delete cascade,
  vendor_id         uuid not null references public.vendor_profiles(id) on delete cascade,
  status            text not null default 'pending'
                    check (status in ('pending','confirmed','out_for_delivery','delivered','rejected','cancelled')),
  total_amount      numeric(12,2) not null default 0,
  notes             text,
  payment_method    text default 'cash',
  location_lat      double precision,
  location_lng      double precision,
  location_address  text,
  min_total_order   numeric(12,2),
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

-- ── Order Items ──
create table if not exists public.order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references public.orders(id) on delete cascade,
  product_id  uuid not null references public.products(id) on delete set null,
  quantity    int not null,
  price       numeric(12,2) not null,
  subtotal    numeric(12,2) not null,
  created_at  timestamptz default now()
);

-- ── Reviews (bidirectional: vendor ↔ wholesaler) ──
create table if not exists public.reviews (
  id            uuid primary key default gen_random_uuid(),
  reviewer_id   uuid not null references public.profiles(id) on delete cascade,
  reviewer_role text not null check (reviewer_role in ('vendor','wholesaler')),
  target_id     uuid not null,
  target_role   text not null check (target_role in ('vendor','wholesaler')),
  rating        int not null check (rating between 1 and 5),
  comment       text,
  created_at    timestamptz default now()
);

-- ── Notifications ──
create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  type        text not null,
  title       text not null,
  message     text not null,
  is_read     boolean default false,
  metadata    jsonb,
  created_at  timestamptz default now()
);

-- ============================================================
-- Indexes
-- ============================================================
create index if not exists idx_vendor_profiles_user    on public.vendor_profiles(user_id);
create index if not exists idx_wholesaler_profiles_user on public.wholesaler_profiles(user_id);
create index if not exists idx_products_vendor         on public.products(vendor_id);
create index if not exists idx_products_page           on public.products(page_id);
create index if not exists idx_orders_vendor           on public.orders(vendor_id);
create index if not exists idx_orders_wholesaler       on public.orders(wholesaler_id);
create index if not exists idx_order_items_order       on public.order_items(order_id);
create index if not exists idx_reviews_target          on public.reviews(target_id, target_role);
create index if not exists idx_notifications_user      on public.notifications(user_id);

-- ============================================================
-- Row Level Security
-- ============================================================

-- Profiles
alter table public.profiles enable row level security;
create policy "Users can read own profile"     on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"   on public.profiles for update using (auth.uid() = id);
create policy "Admin reads all profiles"       on public.profiles for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Vendor Profiles
alter table public.vendor_profiles enable row level security;
create policy "Public read verified vendors"   on public.vendor_profiles for select using (is_verified = true and is_active = true);
create policy "Vendor reads own profile"       on public.vendor_profiles for select using (user_id = auth.uid());
create policy "Vendor updates own profile"     on public.vendor_profiles for update using (user_id = auth.uid());
create policy "Admin manages vendors"          on public.vendor_profiles for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Wholesaler Profiles
alter table public.wholesaler_profiles enable row level security;
create policy "Wholesaler reads own profile"   on public.wholesaler_profiles for select using (user_id = auth.uid());
create policy "Wholesaler updates own profile" on public.wholesaler_profiles for update using (user_id = auth.uid());
create policy "Admin manages wholesalers"      on public.wholesaler_profiles for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Vendors read wholesaler on order" on public.wholesaler_profiles for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'vendor')
);

-- Vendor Pages (private to vendor only)
alter table public.vendor_pages enable row level security;
create policy "Vendor manages own pages"       on public.vendor_pages for all using (
  vendor_id in (select id from public.vendor_profiles where user_id = auth.uid())
);
create policy "Admin reads all pages"          on public.vendor_pages for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Products
alter table public.products enable row level security;
create policy "Vendor manages own products"    on public.products for all using (
  vendor_id in (select id from public.vendor_profiles where user_id = auth.uid())
);
create policy "Active products readable"       on public.products for select using (is_active = true);
create policy "Admin reads all products"       on public.products for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Orders
alter table public.orders enable row level security;
create policy "Wholesaler manages own orders"  on public.orders for all using (
  wholesaler_id in (select id from public.wholesaler_profiles where user_id = auth.uid())
);
create policy "Vendor reads own orders"        on public.orders for select using (
  vendor_id in (select id from public.vendor_profiles where user_id = auth.uid())
);
create policy "Vendor updates own orders"      on public.orders for update using (
  vendor_id in (select id from public.vendor_profiles where user_id = auth.uid())
);
create policy "Admin reads all orders"         on public.orders for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Order Items
alter table public.order_items enable row level security;
create policy "Order owner reads items"        on public.order_items for select using (
  order_id in (
    select id from public.orders where
      wholesaler_id in (select id from public.wholesaler_profiles where user_id = auth.uid())
      or vendor_id in (select id from public.vendor_profiles where user_id = auth.uid())
  )
);
create policy "Wholesaler inserts items"       on public.order_items for insert with check (
  order_id in (select id from public.orders where wholesaler_id in (select id from public.wholesaler_profiles where user_id = auth.uid()))
);
create policy "Admin reads all items"          on public.order_items for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Reviews
alter table public.reviews enable row level security;
create policy "Anyone reads reviews"           on public.reviews for select using (true);
create policy "Auth users create reviews"      on public.reviews for insert with check (reviewer_id = auth.uid());

-- Notifications
alter table public.notifications enable row level security;
create policy "User reads own notifications"   on public.notifications for select using (user_id = auth.uid());
create policy "User updates own notifications" on public.notifications for update using (user_id = auth.uid());

-- Enable realtime for notifications
alter publication supabase_realtime add table public.notifications;
