import { Outlet } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import NavbarHome from "../components/NavbarHome";
const LoginLayout = (isLogin) => {
  return (
    <>
    
    <NavbarHome/>
      <Outlet/>
      <ToastContainer/>
    </>
  )
}

export default LoginLayout