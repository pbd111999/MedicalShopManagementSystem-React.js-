
import { useLoaderData, useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaMapMarker } from "react-icons/fa";
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import React from 'react'


const ProfileName = (function() {
    const full_name = "";
      
    const getName = function() {
          return full_name;    // Or pull this from cookie/localStorage
        };
      
        const setName = function(name) {
          full_name = name;     
          // Also set this in cookie/localStorage
        };
      
        return {
          getName: getName,
          setName: setName
        }
      
      })();
    
      export default ProfileName;    

   

