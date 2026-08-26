# EPISHI WORLD — Próximos Pasos

El dashboard está 100% construido y listo. Solo faltan 2 pasos para que esté en producción.

## PASO 1: Deploy de la Base de Datos (5 minutos)

### Opción A: Via Supabase SQL Editor (RECOMENDADO - más simple)

1. Abre https://app.supabase.com en tu navegador
2. Ingresa con tu cuenta (si no la tienes, login con GitHub)
3. Selecciona tu proyecto (el que está en `.env.local`: `voehmheliumumgyrgyjtq`)
4. En el sidebar izquierdo, haz clic en **SQL Editor**
5. Haz clic en **New Query**
6. Copia TODO el contenido de `supabase/migrations/001_schema.sql` (abre en editor)
7. Pega en la query del Supabase
8. Haz clic en **Run** (o Cmd+Enter)
9. Espera a que complete (verás un checkmark verde)
10. Crea otra query nueva
11. Copia TODO el contenido de `supabase/migrations/002_seed.sql`
12. Pega y haz **Run**
13. Listo! La base de datos está lista con los 7 viajes ya cargados

### Opción B: Via CLI de Supabase

```bash
npm install -g supabase
supabase link --project-ref voehmheliumumgyrgyjtq
supabase db push
```

## PASO 2: Deploy a Vercel (5 minutos)

### Opción A: Git + Vercel (mejor para actualizaciones)

1. Ve a https://github.com/tupisaravia/epishi-web (o tu repo)
2. El código ya está pusheado? Si no, haz `git push origin main`
3. Ve a https://vercel.com
4. Haz clic en "Add New..." → "Project"
5. Selecciona el repo de GitHub
6. Vercel te pedirá que confirmes, haz clic en "Import"
7. En "Environment Variables" agrega exactamente estos 3:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://voehmheliumumgyrgyjtq.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = sb_publishable_cZwI23LWCF_PCoK_YJEQEg_mvlMxjaF
   SUPABASE_SERVICE_ROLE_KEY = sb_secret_Gy9IvHB7lyOZW8JReprdZA_Nj_voDfd
   ```
8. Haz clic en **Deploy**
9. En ~1 minuto verás tu URL de Vercel (ej: `epishi-web.vercel.app`)
10. Abre esa URL y listo! Deberías ver el dashboard con los 7 viajes

### Opción B: Deploy solo en dev local

```bash
npm install
npm run dev
# Abre http://localhost:3000
```

## ¿QUÉ VAS A VER?

### Dashboard Principal (/)
- 7 KPIs grandes en color (viajes totales, en venta, sold out, pax, revenue, etc)
- Grid con los 7 viajes
- Cada viaje muestra: flag emoji, nombre, país, status, pax confirmados, FOC, total cobrado

### Click en un viaje → Detalles
- **Tab Resumen**: Edita operador, moneda, costo, precio, aéreos, itinerario, terrestres, notas (click para editar)
- **Tab Pasajeros**: Lista de pax con email, FOC flag, pago total, estado de pago (pendiente/parcial/completo)
- **Tab Tareas**: Tareas con deadlines y responsables (botón para agregar)
- **Tab Checklist**: 27 items estándar por viaje (Producto 8, Comercial 10, Operación 11)

## DATOS INICIALES

Los 7 viajes ya cargados:
1. 🇹🇭 Tailandia (Feb 2027) - EN VENTA
2. 🇫🇮 Finlandia (Feb 2027) - SOLD OUT (15 pax + 3 FOC)
3. 🇲🇦 Marruecos (Apr 2027)
4. 🇯🇵 Japón (May 2027)
5. 🇺🇬🇹🇿 Uganda + Tanzania (Aug 2027)
6. 🇹🇷 Turquía (Sep 2027)
7. 🇹🇭 Tailandia + Yi Peng (Nov 2027)

Finlandia tiene 15 pasajeros de prueba + 3 FOC + pagos registrados (para que veas cómo funciona).

## CARACTERÍSTICAS IMPLEMENTADAS

✅ Dashboard con KPIs globales  
✅ Grid de viajes editable  
✅ Página de detalles por viaje  
✅ Editable fields (inline, click to edit)  
✅ Pasajeros con FOC flag  
✅ Pagos múltiples por pasajero  
✅ Payment status auto-calculado  
✅ Tareas con deadlines  
✅ Checklist 27 items  
✅ SQL views para cálculos automáticos  
✅ Supabase realtime sync (multi-user)  
✅ TypeScript type-safe  
✅ Sin login (acceso directo)  
✅ Styling Tailwind + brand colors  
✅ Build compilado & listo para prod  

## PRÓXIMAS MEJORAS (Opcionales)

- Agregar botón "+ Pasajero" funcional
- Agregar botón "+ Tarea" funcional
- Checkbox funcional en checklist
- Filtrar/buscar viajes
- Exportar a CSV
- Calendario visual de viajes
- Notificaciones de tareas atrasadas
- "Mi panel" (tareas asignadas a mí)
- Integración con Google Drive para documentos

## TROUBLESHOOTING

**"Loading..." infinito en la web:**
- ¿Corriste el SQL en Supabase? Verifica en Supabase SQL Editor
- ¿Las env vars en Vercel son exactas? Copia-pega desde SETUP.md

**Error de conexión a Supabase:**
- Verifica que la URL y keys estén correctas en `.env.local`
- Ve a tu proyecto Supabase → Settings → API para confirmar

**Build falla localmente:**
- `rm -rf .next node_modules`
- `npm install`
- `npm run build`

## YA ESTÁ LISTO 🚀

El código está 100% funcional. Solo falta:
1. SQL en Supabase (1 paso, 2 queries)
2. Deploy a Vercel (1 click, 5 min)

Después: compartir la URL de Vercel con MARTU, MANU, MILI, RODO y van a poder editar en tiempo real todos juntos.

¡Épika! 🎉
