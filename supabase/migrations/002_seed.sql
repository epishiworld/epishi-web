-- ============================================================================
-- EPISHI 2027 — Initial Seed Data
-- ============================================================================

-- Insert 7 trips
insert into trips (slug, name, flag_emoji, country, status, date_start, date_end, duration_text, launch_date, pax_objective, cost_per_pax, price_per_pax, currency, sort_order, notes) values
  ('tailandia-2027', 'Tailandia', '🇹🇭', 'Tailandia', 'en_venta', '2027-02-03', '2027-02-15', '13 días / 12 noches', '2026-08-01', 0, null, null, 'USD', 1, null),
  ('finlandia-2027', 'Finlandia', '🇫🇮', 'Finlandia', 'sold_out', '2027-02-20', '2027-02-24', '5 días / 4 noches', null, 15, null, null, 'USD', 2, 'Sold out: 15 pax pagos + 3 FOC'),
  ('marruecos-2027', 'Marruecos', '🇲🇦', 'Marruecos', 'planificacion', '2027-04-01', '2027-04-09', '10 días / 9 noches', '2026-10-01', 0, null, null, 'USD', 3, 'Fecha aproximada'),
  ('japon-2027', 'Japón', '🇯🇵', 'Japón', 'planificacion', '2027-05-01', '2027-05-14', '14 días', '2026-11-01', 0, null, null, 'USD', 4, 'Fecha aproximada'),
  ('uganda-tanzania-2027', 'Uganda + Tanzania', '🇺🇬🇹🇿', 'Uganda / Tanzania', 'planificacion', '2027-08-01', null, 'A definir', '2027-02-01', 0, null, null, 'USD', 5, 'Duración a confirmar'),
  ('turquia-2027', 'Turquía', '🇹🇷', 'Turquía', 'planificacion', '2027-09-15', null, 'A definir', '2027-03-15', 0, null, null, 'USD', 6, 'Ventana septiembre/octubre 2027'),
  ('tailandia-yipeng-2027', 'Tailandia + Yi Peng', '🇹🇭', 'Tailandia', 'planificacion', '2027-11-01', null, 'A definir', '2027-05-01', 0, null, null, 'USD', 7, 'Fecha aproximada')
on conflict (slug) do nothing;

-- Standard checklist for each trip (Producto / Comercial / Operación)
insert into checklist_items (trip_id, category, label, sort_order)
select t.id, c.category, c.label, c.sort_order
from trips t
cross join (
  values
    ('producto', 'Fechas', 1),
    ('producto', 'Aéreos', 2),
    ('producto', 'Itinerario', 3),
    ('producto', 'Operador', 4),
    ('producto', 'Costo por pax', 5),
    ('producto', 'Precio de venta', 6),
    ('producto', 'Cantidad de pax', 7),
    ('producto', 'Merch', 8),
    ('comercial', 'Fecha de lanzamiento', 1),
    ('comercial', 'Estrategia de lanzamiento', 2),
    ('comercial', 'Objetivo de ventas', 3),
    ('comercial', 'Precio definido', 4),
    ('comercial', 'Landing', 5),
    ('comercial', 'Formulario', 6),
    ('comercial', 'Condiciones de reserva', 7),
    ('comercial', 'Política de cancelación', 8),
    ('comercial', 'Contenido de venta', 9),
    ('comercial', 'Testimonios / social proof', 10),
    ('operacion', 'Fechas confirmadas', 1),
    ('operacion', 'Aéreos confirmados', 2),
    ('operacion', 'Operador confirmado', 3),
    ('operacion', 'Itinerario final', 4),
    ('operacion', 'Terrestres', 5),
    ('operacion', 'Seguro / asistencia', 6),
    ('operacion', 'Visas / requisitos de entrada', 7),
    ('operacion', 'Documentación', 8),
    ('operacion', 'Rooming list', 9),
    ('operacion', 'Vouchers', 10),
    ('operacion', 'Pagos a proveedores', 11)
) as c(category, label, sort_order)
where not exists (
  select 1 from checklist_items ci
  where ci.trip_id = t.id and ci.category = c.category and ci.label = c.label
);

-- Sample data for Finlandia (15 paid passengers + 3 FOC)
-- This is just to demonstrate the structure; real data will be added via the app
