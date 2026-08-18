import Mobile from "./Mobile";
import Nothing from "./assets/Nothing.jpeg"
import oneplus from "./assets/oneplus.jpeg"
import moto from "./assets/moto.jpeg"
import iphone from "./assets/iphone.jpeg"
import { useEffect, useState } from "react";
import "../src/ML.css"
function ML(){
const [mobile,setMobile] = useState([

{   id:1,
    MobileName : "Nothing 4a", 
    Price : 35000,
    image : Nothing,
    inStock : true,
},

{   id:2,
    MobileName : "OnePlus nord 5", 
    Price : 28000,
    image : oneplus,
    inStock : false
},
{   
    id:3,
    MobileName : "MotoEdge 60 Pro ", 
    Price : 30000,
    image : moto,
    inStock : true
},   
{  
    id:4,
    MobileName : "Iphone 17", 
    Price : 150000,
    image : iphone,
    inStock : true
}])

function handleDelete(id){
    const newMobiles = mobile.filter((x)=>x.id !=id)
    setMobile(newMobiles)
}


useEffect(()=>{
    console.log("Use effect called")
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response =>{
        console.log(response);
        return response.json()
    }).then(data=> console.log(data))
},[])
const Out = mobile.map((x,index)=><Mobile key = {index}
         id = {x.id}
         MobileName = {x.MobileName}
         Price = {x.Price}
         image = {x.image}
         inStock = {x.inStock}
         deleted = {handleDelete}
      />)
return(
    <div className="mobile-list">
       {Out}
    </div>
    
);
}
export default ML;
