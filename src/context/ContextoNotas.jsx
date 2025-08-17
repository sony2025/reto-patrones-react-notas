import React, { createContext, useState } from "react";

export const Contexto = createContext();

const ContextoNotas = ({ children }) => {
  const [notas, setNotas] = useState([]);

  const agregarNota = (nota) => {
    setNotas((prevNotas) => [
      ...prevNotas,
      { ...nota, id: Date.now() }
    ]);
  };

  const eliminarNota = (id) => {
    setNotas((prevNotas) => prevNotas.filter((nota) => nota.id !== id));
  };

  return (
    <Contexto.Provider value={{ notas, agregarNota, eliminarNota }}>
      {children}
    </Contexto.Provider>
  );
};

export default ContextoNotas;
