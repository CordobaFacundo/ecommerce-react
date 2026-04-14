import React from 'react';
import { Link } from 'react-router-dom';

function Item({ prod }) {
  return (
    <div className='col-12 col-md-6 col-xl-4'>
      <article className='card h-100 tb-product-card'>
        <img className='card-img-top tb-product-image' src={prod.imagen} alt={prod.nombre} />
        <div className='card-body d-flex flex-column'>
          <span className='tb-product-category'>{prod.categoria}</span>
          <h3 className='tb-product-title'>{prod.nombre}</h3>
          <p className='tb-product-description'>{prod.descripcion}</p>
          <div className='mt-auto d-flex justify-content-between align-items-center gap-3'>
            <p className='tb-product-price mb-0'>${prod.precio}</p>
            <Link to={`/detalle/${prod.id}`} className='btn tb-btn-primary'>
              Ver detalle
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export default Item;
