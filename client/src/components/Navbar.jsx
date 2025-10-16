import React from 'react';
import { Navbar as BSNavbar, Container, Button } from 'react-bootstrap';

const Navbar = ({ user, onLogout }) => {
  return (
    <BSNavbar bg="primary" variant="dark" className="mb-4">
      <Container>
        <BSNavbar.Brand href="/">
          <strong>🔗 URL Shortener</strong>
        </BSNavbar.Brand>
        {user && (
          <div className="d-flex align-items-center">
            <span className="text-white me-3">
              Welcome, <strong>{user.name}</strong>
            </span>
            <Button variant="outline-light" size="sm" onClick={onLogout}>
              Logout
            </Button>
          </div>
        )}
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
