import React from 'react'
import {Link} from 'react-router-dom'

function Header() {
  return (
    <div className='bg-dark d-flex justify-content-between p-2'>
           <h1 className='text-warning'>StoreApp</h1>
         <div>
              <Link className='btn btn-warning me-2' to={'addproduct'}>ADD PRODUCT</Link>
            <Link className='btn btn-warning ms-2' to={'viewproduct'}>VIEW PRODUCT</Link>
             <Link className='btn btn-warning ms-2' to={'/'}>LOGOUT</Link>
         </div>
    </div>
  )
}

export default Header