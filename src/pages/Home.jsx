import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import { FcLike } from "react-icons/fc";
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from '../Redux/slice/productSlice';


function Home() {
  const dispatch=useDispatch()
   const {allproducts}=useSelector(state=>state.productReducer)

   useEffect(()=>{
        dispatch(fetchProducts())
   },[])

   console.log(allproducts);
   
  return (
    <>
     <Header insideHome/>
     <div style={{marginTop:"100px"}} className='container-fluid'>
      <Row>
      {allproducts.map((item)=>(
        <Col className='m-3' key={item.id}>
          <Card style={{ width: '18rem' }}>
            <Link to={`/view/${item.id}`}>
              <Card.Img variant="top" src={item.image} />
            </Link>
            <Card.Body>
              <Card.Title className='text-warning'>{item.title}</Card.Title>
        <Card.Text>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, labore sed reprehenderit sequi recusandae incidunt dolorem. Id recusandae dolorum error nulla. Quasi quo aliquam voluptatibus harum omnis doloremque quidem cupiditate!
        </Card.Text>
        <div className='d-flex justify-content-between'>
          <Button className='btn btn-light'><FcLike />
</Button>
  <Button className='btn btn-light'><FcLike />
</Button>

        </div>
      </Card.Body>
    </Card> 
      </Col>)}
     </Row>
     </div>
    </>
  )
}

export default Home
