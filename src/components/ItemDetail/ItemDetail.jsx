import { useState } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from '../ItemCount/ItemCount';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useCartContext } from '../../contexts/cartContext';

const ItemDetail = ({ producto }) => {
  const [test, setTest] = useState('button');
  const { addToCart } = useCartContext();

  const onAdd = (cant) => {
    addToCart({ ...producto, cantidad: cant });

    toast.success(`🚀 Agregaste ${cant} al carrito! `, {
      position: 'bottom-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });

    setTest('input');
  };

  return (
    <main className='tb-page-section'>
      <section className='container'>
        <article className='tb-detail-card'>
          <div className='row g-4 align-items-center'>
            <div className='col-12 col-lg-6'>
              <img src={producto.imagen} className='tb-detail-image' alt={producto.nombre} />
            </div>
            <div className='col-12 col-lg-6'>
              <span className='tb-product-category'>{producto.categoria}</span>
              <h2 className='tb-detail-title mt-2'>{producto.nombre?.toUpperCase()}</h2>
              <p className='tb-detail-description'>{producto.descripcion}</p>

              <div className='tb-detail-extras'>
                <span>✨ Pan artesanal</span>
                <span>🥬 Ingredientes frescos</span>
                <span>🥤 Combinala con tu bebida favorita</span>
              </div>

              <p className='tb-product-price mt-3 mb-4'>${producto.precio}</p>

              {test === 'button' ? (
                producto.stock > 0 ? (
                  <ItemCount stockTot={producto.stock} initial={1} onAdd={onAdd} />
                ) : (
                  <div className='alert alert-danger mb-0' role='alert'>
                    Stock no disponible
                  </div>
                )
              ) : (
                <Link to='/cart' className='btn tb-btn-primary'>
                  Terminar compra
                </Link>
              )}
            </div>
          </div>
        </article>
      </section>
    </main>
  );
};

export default ItemDetail;
