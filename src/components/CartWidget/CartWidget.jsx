import React from 'react'
import Nav from 'react-bootstrap/Nav'
import { Link } from 'react-router-dom'
import { useCartContext } from '../../contexts/cartContext'

function CartWidget() {
    const { cart } = useCartContext()
    let x = 0
    for (let i = 0; i < cart.length; i++) {
        x += cart[i].cantidad
    }

    return (
        <Nav>
            <Link to={'/Cart'} title="Carrito" className="tb-cart-link">
                <img
                    src="https://cdn.pixabay.com/photo/2013/07/12/17/01/shopping-cart-151685_960_720.png"
                    alt="carrito"
                    className="tb-cart-icon"
                />
                {x === 0 ? null : <span className="badge rounded-pill tb-cart-badge">{x}</span>}
            </Link>
        </Nav>
    )
}

export default CartWidget
