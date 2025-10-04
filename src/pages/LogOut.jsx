

import React from 'react'
import { useNavigate } from 'react-router-dom';
const LogOut = () => {
    const navigate =useNavigate();
       sessionStorage.clear();

       window.location.reload();
   
      
    };
      export default LogOut  

   