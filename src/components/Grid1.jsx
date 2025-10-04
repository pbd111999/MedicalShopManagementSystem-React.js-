// import React from 'react'

// const Grid1 = () => {
//   return (
//    <>
//    </>
//   )
// }

// export default Grid1
import {React,useState} from 'react'
// import CardView from "./Components/Card.js"
// import CardView from './CardView.jsx';
import Table from './Table.jsx';
// import { BsCardText } from "react-icons/bs";
// import { BsListUl } from "react-icons/bs";
import { DataGrid } from '@mui/x-data-grid';

function Grid1({rowData , deleteRow}) {
  const [view,setView] = useState(false)
  // const toggleHandler =(e)=>{
  //   e.preventDefault();
  //   setView(true)
  // }
  // const toggleHandler1=(e)=>{
  //   e.preventDefault();
  //   setView(false)
  // }
  return (
    <div className="App">
      {!view?<Table rowData={rowData } deleteRow={deleteRow}/>: <CardView/>}
        
       <div style={{marginTop:"5%"}}>
       {/* <button size="100%" style={{backgroundColor:"#DCE5EC" }} onClick={toggleHandler1}>{<BsListUl/>}</button>
       <button size="100%" style={{backgroundColor:"#DCE5EC" }} onClick={toggleHandler}>{<BsCardText/>}</button> */}
       </div>
       
      
    </div>
  );
}

export default Grid1;