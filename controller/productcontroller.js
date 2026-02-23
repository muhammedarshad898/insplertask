
const Product=require('../models/productmodel')
const axios=require('axios');

exports.fetchProducts=async(req,res)=>{
    try{
        const response=await axios.get('https://fakestoreapi.com/products');
        const products=response.data;
        await Product.deleteMany({});
        await Product.insertMany(products);
        res.status(200).json({message:'Products fetched and stored successfully'});
    }catch(err){
        console.error('Error fetching products',err);
        res.status(500).json({message:'Error fetching products'});
    }
}