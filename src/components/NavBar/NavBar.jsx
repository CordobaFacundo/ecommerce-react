import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartWidget from '../CartWidget/CartWidget';
import { NavLink } from 'react-router-dom';

function NavBar() {
  const getNavLinkClass = ({ isActive }) =>
    `tb-nav-link ${isActive ? 'tb-nav-link-active' : ''}`;

  return (
    <Navbar expand='lg' className='tb-navbar py-3 sticky-top'>
      <Container>
        <NavLink to='/' className='tb-brand'>
          TataBurger
        </NavLink>

        <Navbar.Toggle aria-controls='basic-navbar-nav' className='tb-navbar-toggle' />
        <Navbar.Collapse id='basic-navbar-nav'>
          <Nav className='me-auto mt-3 mt-lg-0'>
            <NavLink to='/categoria/Carne' className={getNavLinkClass}>
              Carne
            </NavLink>
            <NavLink to='/categoria/Vegana' className={getNavLinkClass}>
              Veganas
            </NavLink>
            <NavDropdown title='Bebidas' id='basic-nav-dropdown' className='tb-nav-dropdown'>
              <NavDropdown.Item href='#action/3.1'>Gaseosas</NavDropdown.Item>
              <NavDropdown.Item href='#action/3.2'>Cervezas</NavDropdown.Item>
              <NavDropdown.Item href='#action/3.3'>Especiales</NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>

        <CartWidget />
      </Container>
    </Navbar>
  );
}

export default NavBar;
