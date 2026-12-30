-- Clase 7 · Esquema equivalente en Postgres / Supabase
-- db/postulaciones.json cumple el mismo rol que esta tabla, pero en un archivo.
-- No incluye credenciales: es solo para leer y comparar.

create table if not exists postulaciones (
  id bigint generated always as identity primary key, -- llave primaria
  nombre text not null,
  rut text not null,
  curso text not null,
  estado text not null default 'pendiente',
  creado_en timestamptz not null default now()
  -- TODO (tarea): agrega aquí la columna correo
);

-- Consultas básicas

-- SELECT: leer todas las postulaciones, de la más antigua a la más nueva
select id, nombre, rut, curso, estado, creado_en
from postulaciones
order by id;

-- SELECT con WHERE: solo las pendientes
select id, nombre, curso
from postulaciones
where estado = 'pendiente';

-- INSERT: guardar una postulación nueva (el id y creado_en se generan solos)
insert into postulaciones (nombre, rut, curso)
values ('Francisca Silva', '55.555.555-5', 'Curso de cocina');

-- El mismo trabajo con el cliente de Supabase (JavaScript), solo como referencia:
--   const { data, error } = await supabase.from('postulaciones').select('*').order('id');
--   const { data, error } = await supabase.from('postulaciones').select('*').eq('estado', 'pendiente');
--   const { data, error } = await supabase
--     .from('postulaciones')
--     .insert({ nombre: 'Francisca Silva', rut: '55.555.555-5', curso: 'Curso de cocina' })
--     .select();
