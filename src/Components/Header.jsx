import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { FaCartArrowDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Badge from "react-bootstrap/Badge";
import { FaRegGrinHearts } from "react-icons/fa";

function Header({insideHome}) {
  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand>
            <Link
              tp={"/"}
              style={{
                textDecoration: "none",
                fontSize: "30px",
                color: "green",
              }}
            >
              <FaCartArrowDown /> E-Cart
            </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          {insideHome&&<Form.Control
            type="text"
            placeholder="Search"
            className="ms-5 w-25"
          />}

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link>
                <Link
                  to={"/wishlist"}
                  style={{
                    color: "green",
                    fontweight: "bold",
                    textDecoration: "none",
                  }}
                >
                  <FaRegGrinHearts />
                  Wishlist <Badge bg="warning">0</Badge>
                </Link>
              </Nav.Link>
              <Nav.Link>
                <Link
                  to={"/cart"}
                  style={{
                    color: "green",
                    fontweight: "bold",
                    textDecoration: "none",
                  }}
                >
                  Cart <Badge bg="warning">0</Badge>
                </Link>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default Header;
