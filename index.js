const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
require('dotenv').config();
const app=express();

const router=require('./routes/route');
app.use(cors());
app.use(express.json());
app.use(router)
const port=process.env.PORT || 5000;
app.get('/',(req,res)=>{
    res.send('Hello World!');
});
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});

mongoose.connect(process.env.DATABASE).then(()=>{
    console.log('Connected to MongoDB');
}).catch((err)=>{
    console.error('Error connecting to MongoDB',err);
});