import React from 'react'
import Navbar from 'react-bootstrap/Navbar'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import NavDropdown from 'react-bootstrap/NavDropdown'
import CartWidget from '../CartWidget/CartWidget'
import { NavLink } from 'react-router-dom'

function NavBar() {
    return (
        <Navbar expand="lg" variant="dark" className="tb-navbar">
            <Container>
                <NavLink to={'/'} className="tb-brand">Tata Burger</NavLink>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <NavLink to={'/categoria/Carne'} className="tb-nav-link">Carne</NavLink>
                        <NavLink to={'/categoria/Vegana'} className="tb-nav-link">Veganas</NavLink>
                        <NavDropdown title="Bebidas" id="basic-nav-dropdown" className="tb-dropdown">
                            <NavDropdown.Item href="#action/3.1">Gaseosas</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">Cerbezas</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Especiales</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
                <CartWidget />
            </Container>
        </Navbar>
    )
}

export default NavBar
