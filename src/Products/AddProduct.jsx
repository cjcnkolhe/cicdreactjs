import axios from 'axios';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function AddProduct() {
            const {register,handleSubmit,reset,setValue,formState:{errors}} = useForm();
                 const navigate=useNavigate();
            function saveData(data){
                console.log(data);
                    axios.post("http://localhost:9090/products",data).then(res=>
                           {
                            console.log(res.status);
                              if(res.status==201){
                              alert("Product Addedd.");
                              reset();
                              navigate('/viewproduct');
                            }
                     }
                    ).catch(err=>console.log(err));       
            }
  return (
      <div className='bg-warning-subtle  py-5'>
           <div className='container mt-3' style={{maxWidth:"500px"}}>
                 <div  className='card'>
                         <div className='card-header bg-warning'>
                                 <h3 className='card-title'>Product Details</h3>
                         </div>
                          <div className='card-body'>
                                 <form onSubmit={handleSubmit(saveData)}>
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
                                      <button className='btn btn-success w-100' type='submit'>SAVE PRODUCT</button>

                                 </form>
                          </div>
                 </div>

           </div>

      </div>
    
  
  );
}

export default AddProduct;