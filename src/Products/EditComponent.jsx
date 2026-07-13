import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom'

function EditComponent() {
                   const {id}=useParams();
                       const {register,handleSubmit,setValue} = useForm();
                       const navigate=useNavigate();

                        const findByProductId=()=>{
                                  axios.get(`http://localhost:9090/products/${id}`).then(res=>{
                                  if(res.status==200){
                                      console.log(res.data);
                                      for(let p in res.data){
                                              setValue(p,res.data[p]);
                                      }
                                     
                                  }

                                  }).catch(err=>console.log(err))
                        }

            useEffect(findByProductId,[])

            function updateProduct(data){
                       axios.put(`http://localhost:9090/products/${data.id}`,data).then(res=>{
                        if(res.status==200){
                            alert("Product Updated..");
                            navigate('/viewproduct');
                        
                        }
                       }).catch(err=>console.log(err))
            }

  return (
 

   
      <div className='bg-warning-subtle py-5'>
           <div className='container mt-3' style={{maxWidth:"500px"}}>
                 <div  className='card'>
                         <div className='card-header bg-warning'>
                                 <h4 className='mb-0'>Update Product Details</h4>
                         </div>
                          <div className='card-body'>
                                 <form onSubmit={handleSubmit(updateProduct)}>
                                          <div className='mb-3'> 
                                               
                                                <input type='hidden' className='form-control'  {...register("id")} placeholder='Enter Product ID'></input>
                                         </div> 
                                           <div className='mb-3'> 
                                                <label>ProductName</label>
                                                <input type='text' className='form-control'  {...register("productName")} placeholder='Enter Product Name'></input>
                                         </div>
                                           <div className='mb-3'> 
                                                <label>Price</label>
                                                <input type='text' className='form-control' {...register("price")} placeholder='Enter Price'></input>
                                         </div>
                                           <div className='mb-3'> 
                                                <label>Category</label>
                                                <input type='text' className='form-control' {...register("category")} placeholder='Enter Category '></input>
                                         </div>
                                           <div className='form-check mb-3'> 
                                                <label>isAvailabe</label>
                                                <input type='checkbox' className='form-check-input' {...register("isAvailable")}></input>
                                         </div>
                                      <button className='btn btn-success w-100'>UPDATE PRODUCT</button>

                                 </form>
                          </div>
                 </div>

           </div>

      </div>
    
  


  )
}

export default EditComponent