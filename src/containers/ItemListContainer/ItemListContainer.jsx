import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './ItemListContainer.css';
import ItemList from '../../components/ItemList/ItemList';
import Loading from '../../components/Loading/Loading';
import { collection, getDocs, getFirestore, query, where } from 'firebase/firestore';

function ItemListContainer({ saludo }) {
  const [hamburguesas, setHamburguesas] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoriaId } = useParams();

  useEffect(() => {
    const db = getFirestore();
    const queryCollection = collection(db, 'productos');
    const queryCollectionFilter = categoriaId
      ? query(queryCollection, where('categoria', '==', categoriaId))
      : queryCollection;

    setLoading(true);
    getDocs(queryCollectionFilter)
      .then((data) => setHamburguesas(data.docs.map((item) => ({ id: item.id, ...item.data() }))))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [categoriaId]);

  return (
    <main className='tb-page-section'>
      <section className='container'>
        <header className='tb-hero'>
          <p className='tb-hero-kicker mb-2'>Tienda artesanal</p>
          <h1 className='tb-hero-title'>{saludo || `Sabores ${categoriaId ? `de ${categoriaId.toLowerCase()}` : 'para todos los gustos'}`}</h1>
          <p className='tb-hero-subtitle mb-0'>
            Ingredientes seleccionados, combinaciones irresistibles y una experiencia de compra simple.
          </p>
        </header>

        {loading ? <Loading /> : <ItemList hamburguesas={hamburguesas} />}
      </section>
    </main>
  );
}

export default ItemListContainer;
