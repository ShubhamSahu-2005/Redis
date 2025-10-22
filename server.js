import express from 'express'
import client from './client.js'
import axios from 'axios';

const app = express();
app.get("/",async(req , res)=>{
    const cacheValue= await client.get('todos');
    if(cacheValue){
        return res.json(JSON.parse(cacheValue));
    }
   
 const {data}=await axios.get('https://jsonplaceholder.typicode.com/todos/');
 await client.set('todos',JSON.stringify(data) );
 await client.expire('todos',30);
 return res.json(data);
});

const PORT= 9000;
app.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`); 
})
