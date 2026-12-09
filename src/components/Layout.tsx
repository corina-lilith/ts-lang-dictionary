
import { useState } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';

function Layout() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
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

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <footer className="bg-dark text-light py-3 mt-auto">
        <Container className="text-center">
          <small>
            © {new Date().getFullYear()} Słownik | English–Polish Dictionary
          </small>
        </Container>
      </footer>
    </>
  );
}

export default Layout;
