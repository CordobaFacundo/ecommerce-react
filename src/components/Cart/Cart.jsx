import { React, useState } from 'react';
import { useCartContext } from '../../contexts/cartContext';
import CartList from '../CartList/CartList';
import { Link } from 'react-router-dom';
import { addDoc, collection, documentId, getDocs, getFirestore, query, where, writeBatch } from 'firebase/firestore';
import Form from '../Form/Form';
import TyforBuying from '../TyforBuying/TyforBuying';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Cart() {
  const { cart, clearCart, totalPrice } = useCartContext();
  const tot = totalPrice();
  const [orderId, setOrderId] = useState('');
  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
    telefono: '',
  });

  const handleCallback = (childData) => {
    setDatos(childData);
  };

  async function generarOrden(e) {
    e.preventDefault();
    const orden = {};

    orden.buyer = datos;
    orden.total = totalPrice();

    orden.items = cart.map((cartItem) => {
      const id = cartItem.id;
      const nombre = cartItem.nombre;
      const precio = cartItem.precio * cartItem.cantidad;
      const cantidad = cartItem.cantidad;

      return { id, nombre, precio, cantidad };
    });

    if (datos.nombre == '' && datos.email == '' && datos.telefono == '') {
      toast.warning('🚀 Formulario incompleto. ', {
        position: 'bottom-right',
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else {
      const db = getFirestore();
      const orderCollection = collection(db, 'orders');
      addDoc(orderCollection, orden)
        .then((resp) => setOrderId(resp.id))
        .then((resp) => console.log(resp?.id));

      const queryCollectionStock = collection(db, 'productos');
      const queryActulizarStock = await query(
        queryCollectionStock,
        where(documentId(), 'in', cart.map((it) => it.id))
      );

      const batch = writeBatch(db);
      await getDocs(queryActulizarStock)
        .then((resp) =>
          resp.docs.forEach((res) =>
            batch.update(res.ref, {
              stock: res.data().stock - cart.find((item) => item.id === res.id).cantidad,
            })
          )
        )
        .finally(() => clearCart());

      batch.commit();
    }
  }

  return (
    <main className='tb-page-section'>
      <section className='container'>
        <div className='tb-cart-shell'>
          <h2 className='tb-section-title mb-4'>Carrito</h2>

          {cart.length < 1 ? (
            <div className='tb-empty-state'>
              <h5 className='mb-3'>Tu carrito está vacío</h5>
              <p className='mb-4'>Elegí tus hamburguesas favoritas para empezar tu pedido.</p>
              <Link to='/' className='btn tb-btn-primary'>
                Ver productos
              </Link>
              {orderId ? <TyforBuying orderId={orderId} /> : <></>}
            </div>
          ) : (
            <>
              <p className='tb-cart-caption'>Estos son los productos que agregaste:</p>
              <div className='table-responsive'>
                <table className='table tb-cart-table align-middle'>
                  <thead>
                    <tr>
                      <th scope='col'>Quitar</th>
                      <th scope='col'>Producto</th>
                      <th scope='col'>Precio</th>
                      <th scope='col'>Cantidad</th>
                      <th scope='col'>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>{cart.map((item) => <CartList key={item.id} item={item} />)}</tbody>
                </table>
              </div>

              <div className='tb-cart-footer'>
                <div>
                  <h3 className='tb-total-price mb-2'>Total: ${tot}</h3>
                  <button className='btn btn-outline-danger' onClick={clearCart}>
                    Vaciar carrito
                  </button>
                </div>
                <div className='tb-cart-form-wrap'>
                  <Form inputCallback={handleCallback} />
                  <button className='btn tb-btn-primary mt-3' onClick={generarOrden}>
                    Finalizar compra
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default Cart;
