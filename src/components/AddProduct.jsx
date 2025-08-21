import React from 'react'
import axios from 'axios'
import { useState } from 'react';
export default function PostData(){
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [rate, setRate] = useState("");
    const[count, setCount]=useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("https://fakestoreapi.com/products",{
        title:title,
        price:price,
        image:image,
        rating: {
    rate: parseFloat(rate),
    count: parseInt(count)
  }
        })
        .then((response)=>{
            const newProduct={
                ...response.data,
                rating:{rate:parseFloat(rate),count:parseInt(count)}
            };
        console.log(newProduct);
        
            alert(`Success! Created user with ID: ${response.data.id}`)
            setTitle("");
            setPrice("");
             setImage("");
              setRate("");
              setCount("")
              
        })
        .catch(error=>{
            alert("Error created User");
            console.error(error)
    });
};
return(
    <div style={{padding:"20px"}}>
        <h2>Add Product</h2>
        <form onSubmit={handleSubmit}>
            <div style={{marginBottom:"10px"}}>
                <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e)=> setTitle(e.target.value)}
                required
                style={{padding:"8px",width:"280px"}}
                />
                </div>
                <div style={{marginBottom:"10px"}}>
                    <input
                    type='number'
                    placeholder='Price'
                    value={price}
                    onChange={(e)=>setPrice(e.target.value)}
                    required
                    style={{padding:"8px",width:"280px"}}
                    />
                </div>
                <div style={{marginBottom:"10px"}}>
                <input
                type="text"
                placeholder="Image Url"
                value={image}
                onChange={(e)=> setImage(e.target.value)}
                required
                style={{padding:"8px",width:"280px"}}
                />
                </div>
                <div style={{marginBottom:"10px"}}>
                <input
                type="Number"
                placeholder="Rating(rate)"
                value={rate}
                onChange={(e)=> setRate(e.target.value)}
                required
                style={{padding:"8px",width:"280px"}}
                />
                </div>
                <div style={{marginBottom:"10px"}}>
                <input
                type="Number"
                placeholder="Rating(count)"
                value={count}
                onChange={(e)=> setCount(e.target.value)}
                required
                style={{padding:"8px",width:"280px"}}
                />
                </div>
                <button type="submit" style={{padding:"8px 16px"}}>Submit</button>
        </form>
        </div>
);
}
