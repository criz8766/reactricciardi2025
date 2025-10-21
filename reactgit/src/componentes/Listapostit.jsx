import React, { useState, useEffect, Fragment } from 'react';
import { PostIt } from './PostIt';

export function PostItContainer() {
  const [notas, setNotas] = useState(() => {
    const notasGuardadas = localStorage.getItem('notas');
    if (notasGuardadas) {
      return JSON.parse(notasGuardadas);
    } else {
      return [];
    }
  });

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  useEffect(() => {
    localStorage.setItem('notas', JSON.stringify(notas));
  }, [notas]);

  const handleAgregar = (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    const nuevaNota = { id: Date.now(), titulo, descripcion };
    setNotas([...notas, nuevaNota]);

    setTitulo('');
    setDescripcion('');
  };

  const handleEliminar = (id) => {
    setNotas(notas.filter(nota => nota.id !== id));
  };

  return (
    <Fragment>
      <form onSubmit={handleAgregar} className="row align-items-center">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Título"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
          />
        </div>

        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <button type="submit" className="btn btn-dark">
            AGREGAR
          </button>
        </div>
      </form>

      <ul className="row list-unstyled">
        {notas.map(nota => (
          <PostIt key={nota.id} id={nota.id} titulo={nota.titulo} descripcion={nota.descripcion} onEliminar={handleEliminar} />
        ))}
      </ul>
    </Fragment>
  );
}