const pool = require('../config/db')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')




const register = async(req, res)=>{
    try{
        console.log("REQ BODY:", req.body)
        const {name, email, password} = req.body
        const userExist = await pool.query(
            "SELECT * FROM users WHERE email = $1", [email]
        )
        if(userExist.rows.length > 0){
            return res.status(401).json({message: "User already exist"})
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = await pool.query(
            "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
            [name, email, hashPassword]
        )
        res.json(newUser.rows[0])


    }catch(err) {
  console.log("❌ REGISTER FAILED FULL ERROR:")
  console.log(err)
  console.log("❌ MESSAGE:", err.message)

  return res.status(500).json({
    message: err.message,
  })
}
}

/*const register = async (req, res) => {
  try {
    // 1. CHECK INPUT FIRST
    console.log("REQ BODY:", req.body)

    const { name, email, password } = req.body

    // 2. TEST DB CONNECTION (optional but powerful)
    console.log("Testing DB connection...")
    const test = await pool.query("SELECT NOW()")
    console.log("DB connected:", test.rows)

    // 3. CHECK IF USER EXISTS QUERY
    console.log("Checking if user exists...")

    const userExist = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    )

    console.log("User check result:", userExist.rows)

    if (userExist.rows.length > 0) {
      return res.status(401).json({ message: "User already exist" })
    }

    // 4. BEFORE HASHING
    console.log("Hashing password...")

    const hashPassword = await bcrypt.hash(password, 10)

    // 5. BEFORE INSERT
    console.log("Inserting user...")

    const newUser = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, hashPassword]
    )

    console.log("User created:", newUser.rows[0])

    res.json(newUser.rows[0])

  } catch (err) {
    console.log("Server error:", err.message)
    res.status(500).json({ message: "Server error" })
  }
}

*/







