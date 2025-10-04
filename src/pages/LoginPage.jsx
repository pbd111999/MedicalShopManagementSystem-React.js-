import React from "react"
import { useState } from "react";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import NavbarHome from "../components/NavbarHome";
import ProfileName from "./ProfileName";
// import NavbarHome from "../components/NavbarHome";
// import { redirect } from "react-router-dom";
// import Navbar from "../components/Navbar";
const LoginPage = () => {
    const [UserName, setUserName] = useState('');
    const [Password, setPassword] = useState('');
  
    const navigate =useNavigate();
    const Login = ()=>{
      //alert('test');
      
        if(UserName == "Prathamesh" && Password == "PrathameshBD@111999")
        {
          sessionStorage.setItem('User',UserName);
           
            ProfileName.setName(UserName);
            toast.success('Login Successfully');
            // <Navbar/>
           return navigate('/Dashbord');
            //  <NavbarHome/>
            
        }
        else
        {
            toast.success('Login Fail Please Check User Name OR Password');
        }
    }
  return(
    <>
 
 <section className='bg-indigo-50'>
 {/* <Redirect  to='/NewClient-Data'/> */}
 {/* <redirect  to="/NewClient-Data" /> */}
     <div className='container m-auto max-w-2xl py-24' style={{ width: '400px' }}>
         <div className='bg-white px-6 py-8 mb-4 shadow-md rounded-md  border m-4 md:m-0'>
           <form >
    
             <h2 className='text-3xl text-center font-semibold mb-6'>LOGIN PAGE</h2>
             <div className='border border-black-150 mb-5'></div>
            
            
        
   
  
            <div className='mb-4'>
                <label htmlFor="Company" className="block text-gray-700 font-bold mb-2"  style={{ marginLeft: '125px' }}
                >User Name</label>
                <input 
                   type='text'
                   id='UserName'
                   name='UserName'
                   className='border rounded w-full py-2 px-3' style={{ marginLeft: '45px',width:'250px' }}                          
                   value={UserName}
                   onChange={(e) => setUserName(e.target.value)}
                />
            </div>
         
           
          <div className='mb-4'>
               <label htmlFor="contact_email" className="block text-gray-700 font-bold mb-2" style={{ marginLeft: '125px' }}
               > Password</label>
               <input 
               type='password'
              
               id='Password'
               name='Password'
               className='border rounded w-full py-2 px-3' style={{ marginLeft: '45px',width:'250px' }}          
               value={Password}
               onChange={(e) => setPassword(e.target.value)}
               />
           </div>
           
         
            <div>
              
                <button  onClick={Login}
                    
                  className='bg-indigo-500 hover-indigo-600 text-while font-bold py-2 px-4 rounded-lg w-full
                              focus:outline-none focus:shadow-outline '
                              type='submit' style={{ width: '100px', marginLeft: '115px', marginTop:'20px' }}
                >LOGIN</button>
                

          
               

                
            </div>

          
             </form>
             </div>
             </div>
         </section>
    </>
  )
}

export default LoginPage


// // import React from 'react';
// // import { useState,Redirect } from 'react';



// // const LoginPage = () => {

// //     const [username, setUsername] = useState('my user name');
// //     const [password, setPassword] = useState('pass');
   

// //     const loginClicked = () => {
// //         if (username === 'Yash' && password === '123') {
// //             console.log("Login Success");
          

// //             setloginStatus(true);
// //         } else {
// //             console.log("Login Failed");
           
        



// //         }
// //     }


// //     return (
// //         <div>
// //             <h1>Login</h1>
// //             <div className="container">

           
// //             <Redirect  to='/NewClient-Data'/>
// //                 User Name: 
// //                 <input type="text" 
// //                 name="username"
// //                  value={username}
// //                     onChange={(e) => { setUsername(e.target.value) }}
// //                 />

// //                     Password:
// //                      <input type="password"
// //                       name="password" 
// //                       onChange={(e) => { setPassword(e.target.value) }} />
// //                 <button className="btn btn-success" onClick={loginClicked} >Login</button>
// //             </div>
// //         </div>
// //     )
// // }


// // export default LoginPage;

//  import React, { useState } from 'react';
//         import { useNavigate } from 'react-router-dom';
    
//         export default function Login() {
//           const [username, setUsername] = useState('');
//           const [password, setPassword] = useState('');
//           const [error, setError] = useState('');
//           const navigate = useNavigate();
    
//           const handleSubmit = async (event) => {
//             event.preventDefault();
//             try {
//               await authenticate(username, password); // Assuming you have the authenticate function
//               navigate('/');
//             } catch {
//               setError('Invalid username or password');
//             }
//           };
    
//           return (
//             <form onSubmit={handleSubmit}>
//               <label>
//                 Username:
//                 <input
//                   type="text"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                 />
//               </label>
//               <label>
//                 Password:
//                 <input
//                   type="password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//               </label>
//               {error && <p>{error}</p>}
//               <input type="submit" value="Submit" />
//             </form>
//           );
//         }