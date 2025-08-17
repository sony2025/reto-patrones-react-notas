import { useContext } from "react";
import { Contexto } from "./context/ContextoNotas";


const ListaTarjetas = () => {
  const { notas, eliminarNota } = useContext(Contexto);

  if (notas.length === 0) {
    return <p>No hay notas aún.</p>;
  }

  return (
    <>
      <div className="contenedor-tarjetas">
        {notas.map((nota) => (
          <div key={nota.id} className="tarjeta-nota">
            <div className="contenido-tarjeta">
              <h3>{nota.titulo}</h3>
              <p>{nota.contenido}</p>
              {nota.descripcion && <div className="descripcion-nota">{nota.descripcion}</div>}
              <button className="btn-rojo" onClick={() => eliminarNota(nota.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>

    </>
  );
};

export default ListaTarjetas;
