import React from 'react';

export function PostIt({titulo, descripcion, id, onEliminar}) {
  const divStyle = {width: '90%', height: '90%', minHeight: '15em', position: 'relative'};
  
  return (
    <li className="col-lg-3 col-md-6 col-12 m-0 p-2 post-it">
        <div style={divStyle}>
            <button 
                onClick={() => onEliminar(id)} 
                className="btn btn-danger btn-sm"
                style={{ position: 'absolute', top: '10px', right: '10px' }}
            >x</button>
            
            <h2>{titulo}</h2>
            <p>{descripcion}</p>
        </div>
        <br/>
    </li>
  );
}