import React from 'react';
import { Fragment } from 'react';

import "./estilos/bootstrap.min.css";
import "./estilos/style.css"; 

import { PostItContainer } from './componentes/Listapostit';

export function App() {
  return (
    <Fragment>
      <div className="container mt-5">
        <h1 className="text-center">Post It Simulator!</h1>
        <PostItContainer />
      </div>
    </Fragment>
  );
}