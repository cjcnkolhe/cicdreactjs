import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function ViewProduct() {

const [products,setProducts]=useState([])

            const getProducts=()=>{
                axios.get('http://localhost:9090/products').then(
                           res=>{
                                  setProducts(res.data);
                           }
                ).catch(error=>{
                       console.log(error);
                })
            }

             useEffect(getProducts,[])

             function deleteProduct(id){

                             axios.delete(`http://localhost:9090/products/${id}`).then(
                                          res=>{
                                            if(res.status==200){
                                              alert("product successfully deleteed...");
                                              getProducts();
                                            }
                                          }

                             ).catch(e=>console.log(e))                      
             }
  return (
    <div>
        
              <table className='table table-striped'>
                    <thead>
                        <tr>
                              <th>ID</th>
                              <th>ProductName</th>
                              <th>Category</th>
                              <th>Price</th>
                              <th>isAvailable</th>
                              <th>Action</th>
                        </tr>
                    </thead>
                       <tbody>
                            {
                                products.map((p,i)=><tr key={i}>
                                                <td>{p.id}</td>
                                                  <td>{p.productName}</td>
                                                    <td>{p.category}</td>
                                                      <td>{p.price}</td>
                                                      <td><input type='checkbox' checked={p.isAvailable} ></input></td>
                                                      <td><button className='btn btn-danger' onClick={()=>deleteProduct(p.id)}><i class="bi bi-trash3"></i></button>
                                                      <Link className='btn btn-success ms-2'  to={`/edit/${p.id}`}><i class="bi bi-pencil"></i></Link>
                                                      </td>
                                </tr>)
                            }
                       </tbody>

              </table>


    </div>
  )
}

export default ViewProduct