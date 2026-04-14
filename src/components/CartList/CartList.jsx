import React from 'react';
import { useCartContext } from '../../contexts/cartContext';

function CartList({ item }) {
  const { removeItem } = useCartContext();

  return (
    <tr>
      <td>
        <button className='btn btn-sm btn-outline-danger' onClick={() => removeItem(item.id)}>
          ✕
        </button>
      </td>
      <td className='fw-semibold'>{item.nombre}</td>
      <td>${item.precio}</td>
      <td>{item.cantidad}</td>
      <td className='fw-semibold'>${item.precio * item.cantidad}</td>
    </tr>
  );
}

export default CartList;
