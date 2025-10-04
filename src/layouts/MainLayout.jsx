import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
const MainLayout = (isLogin) => {
  return (
    <>
    
    <Navbar/>
     {/* <NavbarHome/> */}
      <Outlet/>
      <ToastContainer/>
    </>
  )
}

export default MainLayout