const pool = require('../config/db')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')




const register = async (req, res) => {
  try {

    //console.log("REQ BODY:", req.body)

// -------sanitize input--------------

    let { name, email, password } = req.body

    name = name.trim()
    email = email.trim().toLowerCase()
    password = password.trim()

    const userExist = await pool.query(
      "SELECT * FROM users WHERE LOWER(TRIM(email)) = $1",
      [email]
    )

    if (userExist.rows.length > 0) {
      return res.status(409).json({ message: "User already exists" })
    }

    const hashPassword = await bcrypt.hash(password, 10)

    const newUser = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email, hashPassword]
    )

    return res.json(newUser.rows[0])

  } catch (err) {
    //console.log(err)
    return res.status(500).json({ message: err.message })
  }
}

//---------Login function-------

const login = async (req, res) => {
  try {
    let { email, password } = req.body

    // sanitize input

    email = email.trim().toLowerCase()
    password = password.trim()

    const user = await pool.query(
      "SELECT * FROM users WHERE LOWER(TRIM(email)) = $1",
      [email]
    )

    if (user.rows.length === 0) {
      return res.status(401).json({ message: "User not found" })
    }

    const valid = await bcrypt.compare(
      password,
      user.rows[0].password
    )

    if (!valid) {
      return res.status(401).json({ message: "Wrong password" })
    }

    const token = jwt.sign(
      { id: user.rows[0].id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    )

    return res.json({
      token,
      user: {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role
      }
    })

  } catch (err) {
    //console.log("LOGIN ERROR:", err.message)

    return res.status(500).json({
      message: "Server error"
    })
  }
}

 
module.exports = {register,login}





