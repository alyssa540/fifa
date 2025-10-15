import React from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

const Navbarr = () => {
    return (
        <div>
            <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand >FiFa</Navbar.Brand>
        <ul className='list '>
            <li>Home</li>
            <li>Players</li>
            <li>About</li>
            <li>Contact</li>
        </ul>
      </Container>
    </Navbar>
        </div>
    );
}

export default Navbarr;
