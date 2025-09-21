import { Container, Nav, Navbar, Stack } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useContext, useState, useEffect } from "react";

const NavBar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isSmallScreen = windowWidth < 768;

  return (
    <Navbar
      bg="dark"
      className="mb-4"
      style={{
        height: isSmallScreen ? "0" : "3.75rem",
        overflow: "hidden",
        transition: "height 0.3s ease-in-out",
        opacity: isSmallScreen ? 0 : 1,
        visibility: isSmallScreen ? "hidden" : "visible"
      }}
    >
      <Container>
        <h2>
          <Link to="/" className="link-light text-decoration-none">
            ChattApp
          </Link>
        </h2>

        {user && windowWidth >= 992 && (
          <span className="text-warning">Logged in as {user?.name}</span>
        )}

        <Nav>
          <Stack direction="horizontal" gap={windowWidth >= 576 ? 3 : 2}>
            {user && (
              <>
                <Link
                  onClick={() => logoutUser()}
                  to="/login"
                  className="link-light text-decoration-none"
                  style={{ fontSize: windowWidth >= 576 ? '1rem' : '0.9rem' }}
                >
                  Logout
                </Link>
              </>
            )}

            {!user && (
              <>
                <Link
                  to="/login"
                  className="link-light text-decoration-none"
                  style={{ fontSize: windowWidth >= 576 ? '1rem' : '0.9rem' }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="link-light text-decoration-none"
                  style={{ fontSize: windowWidth >= 576 ? '1rem' : '0.9rem' }}
                >
                  Register
                </Link>
              </>
            )}
          </Stack>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavBar;
