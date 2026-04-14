import React from 'react'
import { Link } from 'react-router-dom'

function Item({ prod }) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4 tb-product-col">
      <div className="card tb-card">
        <div className="tb-card-image-wrap">
          <img className="card-img-top tb-card-img" src={prod.imagen} alt={prod.nombre} width="300" height="200" />
        </div>
        <div className="card-body">
          <span className="tb-badge">{prod.categoria}</span>
          <h3 className="card-title h5 mb-2">{prod.nombre.toUpperCase()}</h3>
          <div className="card-text">{prod.descripcion}</div>
          <hr />
          <div>Precio:</div>
          <p className="tb-price">${prod.precio}</p>
          <Link to={`/detalle/${prod.id}`} className="btn tb-btn-primary">Ver detalle</Link>
        </div>
      </div>
    </div>
  )
}

export default Item
