import React from 'react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './ItemListContainer.css'
import ItemList from '../../components/ItemList/ItemList'
import Loading from '../../components/Loading/Loading'
import { collection, getDocs, getFirestore, query, where } from 'firebase/firestore'

function ItemListContainer({ saludo }) {
  const [hamburguesas, setHamburguesas] = useState([])
  const [loading, setLoading] = useState(true)
  const { categoriaId } = useParams()

  useEffect(() => {
    const db = getFirestore()
    const queryCollection = collection(db, 'productos')
    const queryCollectionFilter = categoriaId ? query(queryCollection, where('categoria', '==', categoriaId)) : queryCollection

    getDocs(queryCollectionFilter)
      .then(data => setHamburguesas(data.docs.map(item => ({ id: item.id, ...item.data() }))))
      .catch(err => console.log(err))
      .finally(() => setLoading(false))
  }, [categoriaId])

  return (
    <div>
      <section className="tb-hero">
        <h1 className="tb-hero-title">{saludo || 'Bienvenidos a TataBurger'}</h1>
        <p className="tb-hero-subtitle">Sabor intenso, ingredientes frescos y burgers para todos los gustos.</p>
      </section>

      {loading ? <Loading /> : <ItemList hamburguesas={hamburguesas} />}
    </div>
  )
}

export default ItemListContainer
