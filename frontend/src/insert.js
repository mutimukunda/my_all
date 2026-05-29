import axios from "axios";
import React, { useState } from "react";
export default function Insert(){
  const[formInf,newInf]=useState({name:'',email:'',phone:''});
  function handleChange(e){
    newInf({...formInf, [e.target.name]: e.target.value})
  }
  function handleSubmit(e){
    e.preventDefault();
    axios.post('http://localhost:9000/add', formInf)
    .then(function(res){
     // if(err)throw err;
      alert('student added');
    })
  }
   
    return(
        <div>
            
            <form  onSubmit={handleSubmit}>
                name:<input type="text"name="name" value={formInf.name} onChange={handleChange}/><br/>
                email:<input type="email"name="email" value={formInf.email} onChange={handleChange}/><br/>
                phone:<input type="number"name="phone"value={formInf.phone} onChange={handleChange}/><br/>
                <button>SAVE</button><br/><br/>
            </form>
        </div>

    )
}