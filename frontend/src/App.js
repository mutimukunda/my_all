import React from "react";
import Add from "./add";
import Select from "./select";
import Delete from "./delete";
import Update from "./update";
import Register from "./Register";
import Login from "./Login";
import 'bootstrap/dist/css/bootstrap.min.css';


 export default function App(){
  return(
    <div>
      <center>
      <Login/>
      <Register/>
  
    <Add/>
    <Select/>
    <Delete/>
    <Update/>
    </center>

    
    </div>
    
  
  
  )
}

