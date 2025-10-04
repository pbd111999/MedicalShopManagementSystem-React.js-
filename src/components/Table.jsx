import React from 'react'

// import { useState } from 'react';
// import { Route } from 'react-router-dom';
// import { toast } from 'react-toastify';
const Table = ({rowData ,deleteRow}) => {





 // alert('test');
 
 
  return (
   <>
   
     <div class="table" className='border rounded ' style= {{width: '800px',height:'300px',marginTop:'50px', overflowy: 'scroll'}}>
     <div style={{ width: '100%', height: '300px', overflowX: 'scroll', whiteSpace: 'nowrap' }}>
    <thead>
      <tr>
      <th scope="col"  style={{ height: '50px', width: '200px' }}>ID</th>
        <th scope="col"  style={{ height: '50px', width: '200px' }}>Product Name</th>
      
        <th scope="col"  style={{ height: '50px', width: '200px' }}>Quantity</th>
        <th scope="col"  style={{ height: '50px', width: '200px' }}>Price</th>
        <th scope="col"  style={{ height: '50px', width: '200px' }}>Total</th>
       
    
      </tr>
    </thead>
  {/*  <Scrollbar style={{ width: '800px', height: '250px' }}> */}
  
    <tbody >
    {/* <div class="scroll"> */}
    {rowData.map(item=>(  //<---React doesn't recognize this object
                         
           <tr style={{ height: '50px', width: '200px' }}>
        <th  >{item.id}</th>
        <th  >{item.ProductName}</th>
      
        <th>{item.Quantity}</th>      
        <th>{item.price}</th>
        <th>{item.Total}</th>
        
        <th>
        <button type = "Button" onClick={ () => deleteRow(item.id)} > Delete</button>
        </th>
   
           
      
      </tr >  
      
    ))}   
   
    </tbody>
    </div>
    {/* </Scrollbar> */}
  </div>
  
   </>
  )
}

export default Table