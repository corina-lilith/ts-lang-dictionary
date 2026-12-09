
import { useState } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';

function Layout() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="site-layout">

      {/* Navigation */}
      <Navbar
        bg="dark"
        variant="dark"
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
      >
        <Container>
          <Navbar.Brand href="/">
            Słownik
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="main-navbar"
            aria-label="Toggle navigation"
          />

          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <Nav.Link href="/" onClick={() => setExpanded(false)}>
                Home
              </Nav.Link>

              <Nav.Link href="/colours" onClick={() => setExpanded(false)}>
                Colours
              </Nav.Link>

              <Nav.Link href="/categories" onClick={() => setExpanded(false)}>
                Categories
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Global page body */}
      <main className="site-body">
        <Container>
          <Outlet />
        </Container>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light py-3 mt-auto">
        <Container className="text-center">
          <small>
            {new Date().getFullYear()} Słownik | English-Polish Dictionary
          </small>
        </Container>
      </footer>

    </div>
  );
}

export default Layout;
