import React from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from '../../contexts/cartContext';

function CartWidget() {
  const { cart } = useCartContext();
  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <Link to='/cart' title='Carrito' className='tb-cart-widget'>
      <span className='tb-cart-icon' aria-hidden='true'>
        🛒
      </span>
      <span className='tb-cart-label'>Carrito</span>
      {totalItems > 0 ? <span className='tb-cart-badge'>{totalItems}</span> : null}
    </Link>
  );
}

export default CartWidget;
