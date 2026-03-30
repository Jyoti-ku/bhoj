const mysql = require("mysql2/promise")
import dotenv from "dotenv";
const db = mysql.createPool({
 host: process.env.HOST,
 user: process.env.USER,
 password: process.env.PASSWORD,
 database: process.env.DATABASE
})

console.log("MySQL Connected !!")

module.exports = db