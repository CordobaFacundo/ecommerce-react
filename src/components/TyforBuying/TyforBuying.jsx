import React from 'react';

function TyforBuying({ orderId }) {
  return (
    <div className='alert alert-success mt-4 mb-0'>
      <h4 className='alert-heading'>¡Gracias por tu compra!</h4>
      <p className='mb-0'>Código de pedido: <strong>{orderId}</strong></p>
    </div>
  );
}

export default TyforBuying;
