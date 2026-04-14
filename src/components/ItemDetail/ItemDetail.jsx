import { useState } from 'react'
import { Link } from 'react-router-dom'
import ItemCount from '../ItemCount/ItemCount'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useCartContext } from '../../contexts/cartContext'

const ItemDetail = ({ producto }) => {
    const [test, setTest] = useState('button')
    const { addToCart } = useCartContext()

    const onAdd = (cant) => {
        addToCart({ ...producto, cantidad: cant })

        toast.success(`🚀 Agregaste ${cant} al carrito! `, {
            position: 'bottom-right',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        })

        setTest('input')
    }

    return (
        <div className="container tb-detail-wrap">
            <div className="row g-0 position-relative tb-detail-card">
                <div className="col-md-6 mb-md-0 p-md-4 p-3">
                    <img id="imagenDestino" src={producto.imagen} className="w-100 tb-detail-image" width="550" height="450" />
                </div>
                <div className="col-md-6 p-4 ps-md-0">
                    <h3 className="card-title mb-3">{producto.nombre.toUpperCase()}</h3>
                    <p className="card-text tb-detail-category">Hamburguesa tipo: {producto.categoria}</p>
                    <p className="mb-1">Descripcion: {producto.descripcion}</p>
                    <p className="mb-1">Proximamente: salsas</p>
                    <p>Proximamente: bebidas</p>
                    <div>Precio:</div>
                    <p className="tb-detail-price">${producto.precio}</p>
                    <hr />
                    {
                        test == 'button'
                            ? producto.stock > 0
                                ? <ItemCount stockTot={producto.stock} initial={1} onAdd={onAdd} />
                                : <div className="alert alert-danger" role="alert">Stock no disponible</div>
                            : <div>
                                <Link to={'/Cart'} className="btn tb-btn-primary">Terminar compra</Link>
                            </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default ItemDetail
