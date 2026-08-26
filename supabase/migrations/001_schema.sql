-- ============================================================================
-- EPISHI 2027 — Database Schema
-- ============================================================================

-- Trips table
create table trips (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  flag_emoji text,
  country text,
  status text default 'planificacion',
  date_start date,
  date_end date,
  duration_text text,
  launch_date date,
  pax_objective integer default 0,
  cost_per_pax numeric,
  price_per_pax numeric,
  currency text default 'USD',
  operator text,
  flights_text text,
  itinerary_text text,
  terrestres_text text,
  sort_order integer,
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Passengers table
create table passengers (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  name text not null,
  last_name text,
  origin text,
  email text,
  phone text,
  status text default 'reservado',
  is_foc boolean default false,
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Payments table
create table payments (
  id uuid primary key default gen_random_uuid(),
  passenger_id uuid not null references passengers(id) on delete cascade,
  amount numeric not null,
  currency text default 'USD',
  method text,
  payment_date date,
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Tasks table
create table tasks (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  category text,
  label text,
  responsible text,
  deadline date,
  status text default 'pendiente',
  notes text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Merch items table
create table merch_items (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  concept text,
  design_status text,
  product text,
  quantity integer,
  provider text,
  cost numeric,
  packaging text,
  production_status text,
  deadline date,
  ready boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Checklist items table
create table checklist_items (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references trips(id) on delete cascade,
  category text,
  label text,
  sort_order integer,
  completed boolean default false,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- ============================================================================
-- SQL Views for automatic calculations
-- ============================================================================

-- Trip statistics view
create or replace view trip_stats as
select
  t.id as trip_id,
  t.name,
  t.pax_objective,
  coalesce(count(case when p.is_foc = false and p.status = 'confirmado' then 1 end), 0) as pax_confirmados,
  coalesce(count(case when p.is_foc = true then 1 end), 0) as foc_count,
  coalesce(count(case when p.is_foc = false then 1 end), 0) as total_pax_pagos,
  coalesce(count(case when p.is_foc = false and p.status = 'confirmado' then 1 end), 0) + coalesce(count(case when p.is_foc = true then 1 end), 0) as total_viajeros,
  coalesce(sum(case when pay.id is not null then pay.amount else 0 end), 0) as total_cobrado
from trips t
left join passengers p on t.id = p.trip_id
left join payments pay on p.id = pay.passenger_id
group by t.id, t.name, t.pax_objective;

-- Passenger payment status view
create or replace view passenger_payment_status as
select
  p.id as passenger_id,
  p.trip_id,
  p.name,
  t.price_per_pax,
  coalesce(sum(pay.amount), 0) as total_paid,
  case
    when coalesce(sum(pay.amount), 0) = 0 then 'pendiente'
    when coalesce(sum(pay.amount), 0) >= t.price_per_pax then 'completo'
    else 'parcial'
  end as payment_status
from passengers p
left join payments pay on p.id = pay.passenger_id
left join trips t on p.trip_id = t.id
group by p.id, p.trip_id, p.name, t.price_per_pax;

-- Dashboard overview view
create or replace view dashboard_overview as
select
  count(distinct t.id) as total_trips,
  coalesce(count(distinct case when t.status = 'en_venta' then t.id end), 0) as trips_selling,
  coalesce(count(distinct case when t.status = 'sold_out' then t.id end), 0) as trips_sold_out,
  coalesce(sum(ts.pax_confirmados), 0) as total_pax_confirmed,
  coalesce(sum(ts.foc_count), 0) as total_foc,
  coalesce(sum(pps.total_paid), 0) as total_revenue,
  coalesce(sum(case when t.price_per_pax is not null and t.cost_per_pax is not null then (t.price_per_pax - t.cost_per_pax) * ts.pax_confirmados else 0 end), 0) as projected_markup
from trips t
left join trip_stats ts on t.id = ts.trip_id
left join passenger_payment_status pps on t.id = pps.trip_id;

-- ============================================================================
-- Indexes for performance
-- ============================================================================

create index idx_passengers_trip_id on passengers(trip_id);
create index idx_passengers_is_foc on passengers(is_foc);
create index idx_payments_passenger_id on payments(passenger_id);
create index idx_tasks_trip_id on tasks(trip_id);
create index idx_merch_items_trip_id on merch_items(trip_id);
create index idx_checklist_items_trip_id on checklist_items(trip_id);
