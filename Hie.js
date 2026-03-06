const express=require('express');
const app=express();
const  puerto=3000;
app.get('/',(req,res)=>{
    res.send('Hola Mundo con express');
});
app.listen(puerto,()=> {
    console.log(`servidor corriendo en http://localhost:${puerto}`)
});