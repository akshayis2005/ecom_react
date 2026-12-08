import { MdDeleteForever } from 'react-icons/md'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'

function Carts() {
  return (
    <>
      <Header/>
      <div style={{ marginTop:"100px"}}>
        <div className="container-fluid row w-100">
          <div className="col-lg-1"></div>
          <div className="col-lg-6">
            <div className='card rounded mt-3 p-3'>
              <table className='mt-2'>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className='p-4'></td>
                    <td>title</td>
                    <td><img src="" alt="dd" /></td>
                    <td><button className='btn text-danegr fw-bolder'>-</button>
                      <input type="text" name="" id="" className='text-center' style={{ width: "25%"}}/>
                      <button className='btn text-success fw-bolder'>+</button></td>
                    <td className='text-danger'>50</td>
                    <td><button className='btn'><MdDeleteForever className='text-danger' /></button></td>
                  </tr>
                </tbody>
              </table>
              <div className='d-flex justify-content-between mt-2'>
                <button className='btn btn-danger'>Empty Cart</button>
                <Link to={'/'} className='btn btn-warning'>Shop More</Link>
              </div>
            </div> 
          </div>
          <div className="col-lg-4">
            <div className='card shadow p-5'>
              <h1>Cart Summary</h1>
              <h2>Total Products: <span></span></h2>
              <h3>Total Price : <span className='text-danger'>52</span></h3>
            </div>
            <div className='d-grid m-2'>
              <button className='btn btn-success rounded'>Checkout</button>
            </div>
          </div>
          <div className="col-lg-1"></div>
        </div>
      </div>
    </>
  )
}

export default Carts