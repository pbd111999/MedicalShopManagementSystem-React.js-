
import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import React from 'react'

const Dashbord = () => {     
      return (
        <>
    <section className='bg-indigo-50'>
     <div className='container m-auto max-w-2xl py-24' style={{ width: '650px'}}>
         <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0'style={{ backgroundColor: 'gainsboro'}}>
           <form >
             <html>
               <body>
                    <h1 style={{display:'block',fontSize:'23px', marginTop:'0.67em',marginBottom:'0.67em',fontWeight:'bold'}}>WELCOME TO MEDICAL SHOP MANAGMENT SYSTEM</h1>
                    <h2 style={{display:'block',fontSize:'1.5em', marginTop:'0.83em',marginBottom:'0.83em',marginLeft:'160px',fontWeight:'bold'}}>Project Developed By</h2>
                    <h3 style={{display:'block',fontSize:'1.17em', marginTop:'1em',marginBottom:'1em',marginLeft:'135px',fontWeight:'bold'}}>MR.Desai Prathamesh Bapusaheb </h3>
                    <h4 style={{display:'block',fontSize:'1.5em', marginTop:'0.33em',marginBottom:'1.33em',marginLeft:'153px',fontWeight:'bold'}}>Under The guidence Of,</h4>
                    <h5 style={{display:'block',fontSize:'1.17em', marginTop:'1em',marginBottom:'1.67em',marginLeft:'205px',fontWeight:'bold'}}>Miss.Manisha Patil</h5>
                    {/* <h6>This is heading 6</h6> */}
                </body>
            </html>
             </form>
             </div>
             </div>
         </section>
     </>
      )
    };
      export default Dashbord  
