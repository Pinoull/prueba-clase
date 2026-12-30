function TarjetaPostulacion({ postulacion, nombre }) {
  return (
    <li className="tarjeta">
      {nombre}
      <div>
        <h3>{postulacion.nombre}</h3>
        <p>
          {postulacion.id} · RUT: {postulacion.rut}
        </p>
        <p>{postulacion.curso}</p>
      </div>
      <BadgeEstado estado={postulacion.estado} /> {/*ejercicio 5 */}
    </li>
  );
}
function BadgeEstado({ estado }) {
  let clase = "badge badge-pendiente";
  if (estado === "aprobada") clase = "badge badge-aprobada";
  if (estado === "rechazada") clase = "badge badge-rechazada";
  return <span className={clase}>{estado}</span>;
}
