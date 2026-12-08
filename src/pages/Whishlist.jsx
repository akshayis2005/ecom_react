import Header from "../Components/Header"
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { FcLike } from "react-icons/fc";
import { MdDeleteForever } from "react-icons/md";


function Whishlist() {
     

  return (
    <div>
       <Header/>
       <div style={{marginTop:"100px"}} className='container-fluid'>
      <Row>
      <Col className='m-3'>

       <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="" />
      <Card.Body>
        <Card.Title>title....</Card.Title>
        <Card.Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, labore sed reprehenderit sequi recusandae incidunt dolorem. Id recusandae dolorum error nulla. Quasi quo aliquam voluptatibus harum omnis doloremque quidem cupiditate!
        </Card.Text>
        <div className='d-flex justify-content-between'>
          <Button className='btn btn-light'><MdDeleteForever />

</Button>
  <Button className='btn btn-light'><FcLike />
</Button>

        </div>
      </Card.Body>
    </Card> 
      </Col>
     </Row>
     </div>
    </div>
  )
}

export default Whishlist
