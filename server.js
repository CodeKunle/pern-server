
const express = require("express")
const cors = require("cors")
require("dotenv").config()
const productRoutes = require( "./routes/productRoutes")
const authRoutes = require("./routes/authRoutes")
const pool = require("./config/db")

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes)
app.use("/api/login", authRoutes)



/*pool.query("SELECT NOW()")
  .then(res => {
    console.log("🟢 Database connected:", res.rows[0])
  })
  .catch(err => {
    console.log("🔴 Database connection failed:")
    console.log(err.message)
  })

*/

app.get( "/", (req,res)=>{
  res.json({"api":"running now"})}
)


const PORT = process.env.PORT 

app.listen(PORT, ()=>{
  console.log(`Server running fast on port ${PORT}`)
})