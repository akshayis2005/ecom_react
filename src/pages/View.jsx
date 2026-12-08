import Header from "../Components/Header"
import { FcLike } from "react-icons/fc";


function View() {
  return (
    <div>
      <Header/>
      <div style={{marginTop:"200px"}}>
        <div className='row w-100 container'>
          <div className="col-lg-4 mt-5">
              <img src="" alt="image" />
          </div>
          <div className="col-lg-2"></div>
          <div className="col-lg-6 mt-5">
            <p>pid:10</p>
            <h1>title</h1>
            <p>lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, labore sed reprehenderit sequi recusandae incidunt dolorem. Id recusandae dolorum error nulla. Quasi quo aliquam voluptatibus harum omnis doloremque quidem cupiditate!</p>
            <h3>Price:<span className='text-danger'>50</span></h3>
            <div className='d-flex justify-content-between'>
              <button className='btn btn-info rounded'>Whishlist<FcLike /></button>
              <button className='btn btn-success rounded'>Cart<FcLike /></button>

            </div>
          </div>
          </div>
      </div>
      </div>
  
  )
}

export default View
