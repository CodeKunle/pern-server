
const pool = require('../config/db')


exports.stats = async (req, res) => {
    try{
        const users = await pool.query('SELECT COUNT(*) FROM users'

        )
        const products = await pool.query('SELECT COUNT(*) FROM products'

        )
        const revenue = await pool.query('SELECT SUM(total_amount) FROM orders'  

        )
        res.json({
            users: users.rows[0].count,
            products: produts.rows[0].count,
            revenue: revenue.rows[0].sum
        }
        )
    }catch (err) {
        console.log(err.message)
    }

    
}