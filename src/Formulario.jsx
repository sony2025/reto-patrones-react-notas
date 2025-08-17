import { useContext, useState } from "react";
import { Contexto } from "./context/ContextoNotas";
import './Formulario.css';


const Formulario = () => {
  const { agregarNota } = useContext(Contexto);
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const manejarEnvio = (e) => {
  e.preventDefault();
    if (titulo.trim() || contenido.trim() || descripcion.trim()) {
      agregarNota({ titulo, contenido, descripcion });
      setTitulo("");
      setContenido("");
      setDescripcion("");
    }
  };

  return (
    <form onSubmit={manejarEnvio} className="formulario">
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        className="input-titulo"
        style={{ textAlign: 'center' }}
      />
      <input
        type="text"
        value={contenido}
        onChange={(e) => setContenido(e.target.value)}
        className="input-contenido"
      />
      <div style={{textAlign: 'center', fontWeight: '500', marginBottom: '0.3rem'}}>Descripción</div>
      <input
        type="text"
        className="input-contenido"
        value={descripcion}
        onChange={e => setDescripcion(e.target.value)}
        style={{ marginBottom: '1rem' }}
      />
      <button type="submit" className="btn-verde">Agregar Nota</button>
    </form>
  );
};

export default Formulario;