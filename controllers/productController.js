const pool = require('../config/db');



const getProduct =  async(req, res) => {
    try{
        const products = await pool.query('SELECT * FROM products')
        res.send(products.rows);
    }catch(err){
        console.error(err.message);
    }
    
    
}

module.exports = {getProduct};




exports.createProduct = async(req,res)=>{

 const {name,description,price,stock} = req.body

 const product = await pool.query(
   "INSERT INTO products(name,description,price,stock) VALUES($1,$2,$3,$4) RETURNING *",
   [name,description,price,stock]
 )

 res.json(product.rows[0])

}